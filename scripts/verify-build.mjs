#!/usr/bin/env node
// Verify packaged artifacts in dist/ (sizes, sha512/size against latest.yml,
// and Ed25519 signature when present). Used by CI and local release checks.
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { basename, join, resolve } from 'node:path';

const require = createRequire(import.meta.url);
const root = resolve(import.meta.dirname, '..');
const dist = join(root, 'dist');
const yaml = require(join(root, 'node_modules/js-yaml'));
const { verify, EMBEDDED_PUBLIC_KEY } = require(join(root, 'src/main/features/updates/manifest-verify.js'));
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
const MAX_MB = 450;

const manifestPath = join(dist, 'latest.yml');
const text = readFileSync(manifestPath, 'utf8');
const info = yaml.load(text);
if (String(info.version) !== pkg.version) throw new Error('latest.yml version mismatch');
if (info.signature || info.signatures) {
  const check = verify(text, EMBEDDED_PUBLIC_KEY);
  if (!check.ok) throw new Error('latest.yml signature invalid: ' + check.reason);
  console.log('  latest.yml Ed25519 signature OK');
} else {
  console.log('  latest.yml unsigned (expected for PR CI without signing key)');
}
const portablePath = join(dist, 'portable-latest.yml');
let portableInfo = null;
try {
  const pText = readFileSync(portablePath, 'utf8');
  const pCheck = verify(pText, EMBEDDED_PUBLIC_KEY);
  if (!pCheck.ok) throw new Error('portable-latest.yml signature invalid: ' + pCheck.reason);
  portableInfo = pCheck.info;
  console.log('  portable-latest.yml Ed25519 signature OK');
} catch (e) {
  if (e.code !== 'ENOENT') throw e;
}

const exes = readdirSync(dist).filter(f => f.endsWith('.exe'));
if (!exes.length) throw new Error('No .exe produced');
for (const name of exes) {
  const bytes = readFileSync(join(dist, name));
  const mb = bytes.length / 1048576;
  if (mb >= MAX_MB) throw new Error(`${name} is ${mb.toFixed(1)} MB (>= ${MAX_MB} MB)`);
  const sha512 = createHash('sha512').update(bytes).digest('base64');
  const entry = (info.files || []).find(f => basename(f.url) === name)
    || (portableInfo && (portableInfo.files || []).find(f => basename(f.url) === name));
  if (entry) {
    if (String(entry.sha512) !== sha512 || Number(entry.size) !== bytes.length) {
      throw new Error(`${name} does not match its signed manifest`);
    }
    console.log(`  VERIFIED ${name.padEnd(48)} ${mb.toFixed(1)} MB  sha512 OK`);
  } else {
    console.log(`  VERIFIED ${name.padEnd(48)} ${mb.toFixed(1)} MB  (not in manifest)`);
  }
}
