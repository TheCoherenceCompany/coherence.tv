/* Icon data for the React pages, read at build time from the Iconoir set (the set the old
   site fetched from the Iconify CDN in the browser). */
import { createRequire } from 'node:module';
import { getIconData, iconToSVG } from '@iconify/utils';

const require = createRequire(import.meta.url);
const set = require('@iconify-json/iconoir/icons.json');

const missing = new Set();

export function renderIcon(full) {
  const name = full.replace(/^iconoir:/, '');
  const data = getIconData(set, name);
  if (!data) {
    // The old site asked the Iconify CDN for the same name and drew nothing; keep that.
    if (!missing.has(name)) { missing.add(name); console.warn(`icons: "${name}" is not in iconoir; drawn empty, as on the old site`); }
    return { body: '', viewBox: '0 0 24 24' };
  }
  const svg = iconToSVG(data, { height: '1em' });
  return { body: svg.body, viewBox: svg.attributes.viewBox };
}
