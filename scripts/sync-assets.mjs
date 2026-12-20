/* Copy the old site's assets/ folder into public/assets/ (git-ignored), so the build serves the
   same /assets/... addresses the old site did. The old site stays in place at the repository
   root until the switch; after it, move assets/ into public/ and delete this script. */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const from = path.join(ROOT, 'assets');
const to = path.join(ROOT, 'public/assets');
let n = 0;
(function copy(src, dst) {
  fs.mkdirSync(dst, { recursive: true });
  for (const e of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, e.name), d = path.join(dst, e.name);
    if (e.isDirectory()) copy(s, d);
    else if (!fs.existsSync(d) || fs.statSync(d).mtimeMs < fs.statSync(s).mtimeMs || fs.statSync(d).size !== fs.statSync(s).size) { fs.copyFileSync(s, d); n++; }
  }
})(from, to);
console.log(`sync-assets: ${n} file(s) copied to public/assets`);
