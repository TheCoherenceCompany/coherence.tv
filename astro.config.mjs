// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs';
import path from 'node:path';
import { site } from './src/site.config.ts';
import { ROUTES, href } from './src/lib/routes.ts';

// Static output, one folder per page (/about/ -> about/index.html), every internal URL ends in a
// slash. GitHub Pages serves about/index.html at /about/ and redirects /about to it.
//
// The old site published each page as a file, so /about.html (and /about) were its addresses.
// Those keep working: legacyForwarders() writes a small forwarding page at each old address
// (meta refresh, noindex, canonical to the new page), listed in url-map.json.

/** Old addresses of the pages -> flat forwarding files, plus the retired ones (url-map.json). */
function legacyForwarders() {
  const map = JSON.parse(fs.readFileSync(new URL('./url-map.json', import.meta.url), 'utf8'));
  const page = (to) => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>Redirecting…</title>
<meta name="robots" content="noindex">
<link rel="canonical" href="${site.url}${to}">
<meta http-equiv="refresh" content="0; url=${to}">
<script>location.replace(${JSON.stringify(to)} + location.hash)</script>
</head><body><p>This page has moved to <a href="${to}">${site.url}${to}</a>.</p></body></html>
`;
  return {
    name: 'legacy-forwarders',
    hooks: {
      'astro:build:done': ({ dir }) => {
        const out = decodeURIComponent(new URL(dir).pathname);
        console.log(`legacy-forwarders: writing into ${out}`);
        for (const e of map.forward) {
          for (const from of e.from) {
            // /who-for.html -> who-for.html ; extensionless old names (/networks) are served from
            // the directory page by GitHub Pages, so they need no file.
            if (!from.endsWith('.html') || from === '/index.html') continue; // /index.html is the home page itself
            const file = path.join(out, decodeURIComponent(from));
            fs.mkdirSync(path.dirname(file), { recursive: true });
            fs.writeFileSync(file, page(e.to));
          }
        }
      },
    },
  };
}

/** The live stylesheets are imported untouched; two build-time fixes keep them working. */
function oldCss() {
  return {
    name: 'old-css',
    enforce: 'pre',
    transform(code, id) {
      if (id.endsWith('/colors_and_type.css')) {
        // Fonts load from a <link> in the head (no render-blocking @import chain).
        return code.replace(/@import url\('https:\/\/fonts\.googleapis\.com[^)]*\);/, '');
      }
      if (id.endsWith('/site/styles.css')) {
        // Background images are served from /assets/ (copied by scripts/sync-assets.mjs).
        return code.replaceAll("url('../assets/", "url('/assets/");
      }
      return null;
    },
  };
}

const noindex = new Set(Object.entries(ROUTES).filter(([, r]) => /** @type {any} */ (r).noindex).map(([k]) => new URL(href(/** @type {any} */ (k)), site.url).href));

export default defineConfig({
  site: process.env.SITE_URL || site.url,
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    sitemap({ filter: (url) => !noindex.has(url) }),
    legacyForwarders(),
  ],
  vite: { plugins: [oldCss()] },
});
