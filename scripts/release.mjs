#!/usr/bin/env node
/*
 * One-command local release build + verification (NO upload).
 *
 * Runs: structure check -> typecheck -> contracts/unit tests -> build ->
 * electron-builder -> Ed25519 signing of dist/latest.yml -> final checks.
 * The signing key stays OUTSIDE this repository (../GomizSigning/update-private-key.pem
 * or GOMIZ_UPDATE_PRIVATE_KEY). Nothing is pushed or published automatically.
 */
import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import { join, resolve, basename } from 'node:path';

const require = createRequire(import.meta.url);
const root = resolve(import.meta.dirname, '..');
const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';
const run = (cmd, args) => {
  console.log('\n==> ' + cmd + ' ' + args.join(' '));
  if (process.platform === 'win32' && /\.cmd$/i.test(cmd)) {
    execFileSync(process.env.ComSpec || 'cmd.exe', ['/d', '/s', '/c', [cmd, ...args].join(' ')], { cwd: root, stdio: 'inherit' });
  } else {
    execFileSync(cmd, args, { cwd: root, stdio: 'inherit' });
  }
};

run(npm, ['run', 'check:structure']);
run(npm, ['run', 'typecheck']);
run(npm, ['run', 'test:contracts']);
run(npm, ['run', 'build']);
run(npx(), ['electron-builder', '--win', '--x64', '--publish', 'never']);
run(process.execPath, ['scripts/sign-update-manifest.js']);

function npx() { return process.platform === 'win32' ? 'npx.cmd' : 'npx'; }

// Final verification
const dist = join(root, 'dist');
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
const yaml = require(join(root, 'node_modules/js-yaml'));
const { verify, EMBEDDED_PUBLIC_KEY } = require(join(root, 'src/main/features/updates/manifest-verify.js'));
const manifestPath = join(dist, 'latest.yml');
const text = readFileSync(manifestPath, 'utf8');
const info = yaml.load(text);
const check = verify(text, EMBEDDED_PUBLIC_KEY);
if (!check.ok) throw new Error('latest.yml signature verification failed: ' + check.reason);
if (String(info.version) !== pkg.version) throw new Error('latest.yml version mismatch');

// Portable builds cannot self-replace in place via electron-updater, so publish
// a dedicated signed manifest that the portable runtime verifies before downloading.
const exes = readdirSync(dist).filter(f => f.endsWith('.exe'));
const portableExe = exes.find(f => /Portable/i.test(f));
if (!portableExe) throw new Error('Portable .exe not produced');
const portableBytes = readFileSync(join(dist, portableExe));
const portableSha512 = createHash('sha512').update(portableBytes).digest('base64');
const portableManifest = {
  version: pkg.version,
  files: [{ url: portableExe, sha512: portableSha512, size: portableBytes.length }],
  path: portableExe,
  sha512: portableSha512,
  releaseDate: info.releaseDate || new Date().toISOString()
};
writeFileSync(join(dist, 'portable-latest.yml'), yaml.dump(portableManifest, { lineWidth: -1, noRefs: true, sortKeys: false }), 'utf8');
run(process.execPath, ['scripts/sign-update-manifest.js', 'dist/portable-latest.yml']);
const portableText = readFileSync(join(dist, 'portable-latest.yml'), 'utf8');
const portableCheck = verify(portableText, EMBEDDED_PUBLIC_KEY);
if (!portableCheck.ok) throw new Error('portable-latest.yml signature verification failed: ' + portableCheck.reason);
if (!exes.length) throw new Error('No .exe produced in dist/');
const MAX_MB = 450;
for (const name of exes) {
  const file = join(dist, name);
  const bytes = readFileSync(file);
  const mb = bytes.length / 1048576;
  if (mb >= MAX_MB) throw new Error(`${name} is ${mb.toFixed(1)} MB (>= ${MAX_MB} MB limit)`);
  const entry = (info.files || []).find(f => basename(f.url) === name);
  const sha = createHash('sha512').update(bytes).digest('base64');
  const hashOk = entry ? String(entry.sha512) === sha : 'not-listed-in-latest.yml';
  const sizeOk = entry ? Number(entry.size) === bytes.length : 'not-listed-in-latest.yml';
  if (entry && (!hashOk || !sizeOk)) throw new Error(`${name} does not match latest.yml`);
  console.log(`  VERIFIED ${name.padEnd(48)} ${mb.toFixed(1)} MB  sha512=${hashOk}  size=${sizeOk}`);
}
console.log(`  VERIFIED latest.yml  version=${info.version}  Ed25519 signature OK`);
console.log(`  VERIFIED portable-latest.yml  version=${portableCheck.info.version}  Ed25519 signature OK`);

const releaseFiles = [
  `GomizPlayer-PRO-IPTV-Setup-${pkg.version}.exe`,
  portableExe,
  'latest.yml',
  'portable-latest.yml'
];
const checksums = releaseFiles.map(name => {
  const bytes = readFileSync(join(dist, name));
  return `${createHash('sha256').update(bytes).digest('hex')}  ${name}`;
}).join('\n') + '\n';
writeFileSync(join(dist, 'SHA256SUMS.txt'), checksums, 'utf8');
console.log('  GENERATED SHA256SUMS.txt (' + releaseFiles.length + ' entries)');

const tag = 'v' + pkg.version;
console.log('\nReady. Review the files in dist/ and ask for approval before uploading.');
console.log('Suggested upload (only after explicit approval):');
console.log(`  gh release create ${tag} dist/GomizPlayer-PRO-IPTV-Setup-${pkg.version}.exe dist/${portableExe} dist/latest.yml dist/portable-latest.yml dist/SHA256SUMS.txt --title "GomizPlayer PRO IPTV ${pkg.version}" --notes-file docs/RELEASE_DESCRIPTION.md`);
