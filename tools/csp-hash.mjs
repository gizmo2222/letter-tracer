// Checks (and with --fix repairs) the script hash in index.html's Content-Security-Policy meta.
// The CSP allows only the one inline script whose SHA-256 it names, so any edit to the script needs
// the hash updated or the browser blocks the whole page script.
// Usage: node tools/csp-hash.mjs [--file index.html] [--fix] [--dry-run]
// Exit 0 when the hash matches (or was fixed), 1 when it does not match and was not fixed.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SCRIPT = /<script>([\s\S]*?)<\/script>/;
const HASH = /script-src 'sha256-[^']*'/;

// base64 SHA-256 of the exact text between <script> and </script>
export function scriptHash(html) {
  const m = html.match(SCRIPT);
  if (!m) throw new Error('No inline <script> found.');
  // The HTML parser turns CRLF into LF before the browser hashes the script, so hash what it hashes
  return crypto.createHash('sha256').update(m[1].replace(/\r\n?/g, '\n'), 'utf8').digest('base64');
}

// The hash the meta currently names, or null
export function metaHash(html) {
  const m = html.match(/script-src 'sha256-([^']*)'/);
  return m ? m[1] : null;
}

// html with the CSP's script hash recomputed
export function withCspHash(html) {
  if (!HASH.test(html)) throw new Error("No CSP meta with script-src 'sha256-...' found.");
  return html.replace(HASH, () => `script-src 'sha256-${scriptHash(html)}'`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  const file = path.resolve(args.includes('--file') ? args[args.indexOf('--file') + 1] : 'index.html');
  const html = fs.readFileSync(file, 'utf8');
  const want = scriptHash(html), have = metaHash(html);
  console.log(`script hash: sha256-${want}`);
  if (have === want) { console.log('CSP meta matches.'); process.exit(0); }
  console.log(`CSP meta names: ${have ? 'sha256-' + have : 'nothing'}`);
  if (!args.includes('--fix')) {
    console.error('Mismatch. Run: node tools/csp-hash.mjs --fix');
    process.exit(1);
  }
  if (args.includes('--dry-run')) { console.log(`Would rewrite the hash in ${file}.`); process.exit(0); }
  fs.writeFileSync(file, withCspHash(html));
  console.log(`Rewrote the hash in ${file}.`);
}
