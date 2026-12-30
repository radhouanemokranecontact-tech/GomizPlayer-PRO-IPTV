#!/usr/bin/env node
/*
 * Zero-dependency release integrity guard for CI.
 * 1) Validates SHA256SUMS.txt format.
 * 2) Compares it with the sha256 digests reported by GitHub for the latest Release assets.
 * 3) Verifies the Ed25519 signature of latest.yml and portable-latest.yml using the
 *    public key in docs/update-public-key.pem (same canonical form as manifest-verify.js).
 * No npm install / source code needed — designed for a closed-source release repository.
 */
import { createHash, verify as cryptoVerify } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const repo = 'radhouanemokranecontact-tech/GomizPlayer-PRO-IPTV';
const api = `https://api.github.com/repos/${repo}/releases/latest`;
const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'GomizPlayer-CI' };
if (process.env.GH_TOKEN || process.env.GITHUB_TOKEN) {
  headers.Authorization = `Bearer ${process.env.GH_TOKEN || process.env.GITHUB_TOKEN}`;
}

// 1) Checksums file
const sumsText = readFileSync(resolve(root, 'SHA256SUMS.txt'), 'utf8');
const sums = new Map();
for (const line of sumsText.trim().split(/\r?\n/)) {
  const m = /^([0-9a-f]{64})  (.+)$/.exec(line.trim());
  if (!m) throw new Error('Invalid SHA256SUMS.txt line: ' + line);
  sums.set(m[2], m[1]);
}
if (sums.size < 4) throw new Error('SHA256SUMS.txt must list at least 4 assets');
console.log('  SHA256SUMS.txt format OK (' + sums.size + ' entries)');

// 2) GitHub asset digests
const release = await (await fetch(api, { headers })).json();
if (!release || !Array.isArray(release.assets)) throw new Error('Could not fetch latest Release: ' + (release.message || 'unknown'));
for (const asset of release.assets) {
  const expected = sums.get(asset.name);
  if (!expected) continue;
  const actual = String(asset.digest || '').replace(/^sha256:/, '').toLowerCase();
  if (actual !== expected) throw new Error(`Digest mismatch for ${asset.name}: GitHub=${actual} SHA256SUMS=${expected}`);
  console.log('  VERIFIED asset digest', asset.name, expected.slice(0, 16) + '...');
}
for (const name of sums.keys()) {
  if (!release.assets.some(a => a.name === name)) throw new Error('SHA256SUMS entry missing from Release: ' + name);
}

// 3) Manifest signatures (parse the small canonical subset used by manifest-verify.js)
const canonicalString = v => JSON.stringify(String(v));
function canonicalize(info) {
  const parts = ['version=' + canonicalString(info.version)];
  if (info.stagingPercentage !== undefined) parts.push('stagingPercentage=' + JSON.stringify(Number(info.stagingPercentage)));
  if (info.minimumSystemVersion !== undefined) parts.push('minimumSystemVersion=' + canonicalString(info.minimumSystemVersion));
  if (info.validUntil !== undefined) parts.push('validUntil=' + canonicalString(info.validUntil));
  const files = Array.isArray(info.files) ? info.files : [];
  parts.push('files=' + files.length);
  for (const f of files) {
    const e = ['url=' + canonicalString(f.url), 'sha512=' + canonicalString(f.sha512), 'size=' + JSON.stringify(Number(f.size))];
    if (f.blockMapUrl !== undefined) e.push('blockMapUrl=' + canonicalString(f.blockMapUrl));
    parts.push('file{' + e.join(',') + '}');
  }
  return parts.join('\n');
}
function parseManifest(text) {
  const info = { files: [] };
  const fileKeys = new Set(['sha512', 'size', 'blockMapUrl']);
  let inFiles = false;
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line) continue;
    if (/^files:\s*$/.test(line)) { inFiles = true; continue; }
    const sig = /^signature:\s*(.+)$/.exec(line);
    if (sig) { info.signature = sig[1].trim(); continue; }
    if (inFiles && line.startsWith('- ')) {
      const m = /^-\s+url:\s*(.+)$/.exec(line);
      if (m) info.files.push({ url: m[1].trim() });
      continue;
    }
    const kv = /^([A-Za-z0-9]+):\s*(.+)$/.exec(line);
    if (!kv) continue;
    if (inFiles && fileKeys.has(kv[1]) && info.files.length) {
      info.files[info.files.length - 1][kv[1]] = kv[2].trim();
    } else if (!inFiles) {
      info[kv[1]] = kv[2].trim().replace(/^'(.*)'$/, '$1');
    }
  }
  return info;
}
const publicKey = readFileSync(resolve(root, 'docs/update-public-key.pem'), 'utf8');
for (const name of ['latest.yml', 'portable-latest.yml']) {
  const asset = release.assets.find(a => a.name === name);
  if (!asset) throw new Error('Missing manifest in Release: ' + name);
  const text = await (await fetch(asset.browser_download_url, { headers })).text();
  const info = parseManifest(text);
  if (!info.signature) throw new Error(name + ' is not signed');
  const ok = cryptoVerify(null, Buffer.from(canonicalize(info), 'utf8'), publicKey, Buffer.from(info.signature, 'base64'));
  if (!ok) throw new Error(name + ' Ed25519 signature INVALID');
  console.log('  VERIFIED Ed25519 signature', name, 'version', info.version);
}
console.log('RELEASE INTEGRITY OK');
