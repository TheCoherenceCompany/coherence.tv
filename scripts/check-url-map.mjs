/* Every old address in url-map.json must still be answered by the build: a forwarding file
   (/x.html), or the directory page GitHub Pages serves for /x (and /x -> /x/). The target of
   each must exist. Run after the build: node scripts/check-url-map.mjs [dist] */
import fs from 'node:fs';
import path from 'node:path';

const dist = path.resolve(process.argv[2] || 'dist');
const map = JSON.parse(fs.readFileSync(new URL('../url-map.json', import.meta.url), 'utf8'));
const errors = [];
const exists = (p) => fs.existsSync(path.join(dist, decodeURIComponent(p)));
let n = 0;
for (const e of map.forward) {
  const target = e.to.endsWith('/') ? e.to + 'index.html' : e.to;
  if (!exists(target)) errors.push(`target ${e.to} missing`);
  for (const from of e.from) {
    n++;
    const ok = from.endsWith('.html') ? exists(from) : exists(from + '/index.html') || exists(from + '.html');
    if (!ok) errors.push(`${from} is not answered`);
  }
}
if (!exists('assets/Logo.png') || !exists('assets/coherence-logo.svg')) errors.push('assets/ was not carried over');
console.log(`url-map: ${n} old addresses checked, ${errors.length} problem(s)`);
errors.forEach((x) => console.error('ERROR ' + x));
process.exit(errors.length ? 1 : 0);
