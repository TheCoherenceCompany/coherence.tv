# coherence.tv on Astro: migration status

2026-12-20, branch `claude/astro-migration-625778`. **Not merged, not live.** Pages still publishes the old files from `main`; nothing in this branch changes what visitors see until someone switches Pages to GitHub Actions.

## Done

- 19 pages ported (15 old React pages, plus `networks`, `privacy`, `terms`, `journey-article`) to static HTML at `/<name>/`, built with Astro 7 from the calliope-vox starter. The React pages keep their components and class names and are rendered by React once at build time; **no JavaScript framework reaches the browser** (the few behaviours are 70 lines of plain script in `src/scripts/site.ts`: nav border on scroll, persona tabs, journey track, the Start page choice and thank-you).
- Crawlers now get the content. Before: every page was an empty `<div id="root">` filled by development React and in-browser Babel from unpkg. After: full text in the HTML (17 indexable pages, 0 errors from the shared checker).
- Brand: `brand/tokens.json` (contract 1) generated from the live `colors_and_type.css` by `scripts/brand-tokens.py`; `tokens.py check` 0 errors, 0 warnings. The live stylesheets are still what draws the pages.
- Head on every page: title, description, self canonical, Open Graph, Twitter (incl. `@coherencetv`), favicon. JSON-LD `Organization` and `WebSite` on the home page. `robots.txt` (open, names the sitemap), `sitemap-index.xml` (17 pages; the two noindex pages left out), `llms.txt`, branded 404 (status 404 on Pages), `public/CNAME` (same value as the root file), `.nojekyll` at the root and in `public/`.
- Icons: the Iconify CDN script is gone; icons are inline SVG from the same Iconoir set.
- Fonts: Google Fonts now load from a `<link>` in the head, not a CSS `@import` chain.
- `journey-article`: 2.5 MB HTML became 104 KB plus 7 image files and 6 font files (they were base64 inside the page; content unchanged).
- Share card: `assets/social/og-default.png` did not exist (every page declared it and it returned 404). I made a 1200×630 one from the existing `social-previews/linkedin-1-gradient.html`. **Replace it if you want a designed card.**
- URLs: all 40 old addresses are answered (`url-map.json`, checked by `scripts/check-url-map.mjs`): each `/x.html` is a flat forwarding file (meta refresh, noindex, canonical to the new page); `/x` is served by GitHub Pages from `/x/` (301 to the slashed form). `/what-we-do.html` and the broken `/The Coherence Company-print.html` forward to `/`. `/index.html` forwards to `/`.
- CI: `.github/workflows/quality.yml` (pull requests, calls `astro-quality.yml@v1.1`) and `deploy.yml` (calls `astro-deploy.yml@v1.1`; runs on every push to main and by hand).
- Hosting note: `docs/hosting-note.md`.

## Parity (live site as baseline, 1440 and 390 wide, reduced motion)

Visible text identical on all 19 pages, both viewports, with JavaScript on and off (38 screenshot pairs each). Pixel difference: median under 0.15 %, worst 3.32 % (a 1 to 6 px vertical shift on mobile, from one-line rounding, not content). Page heights differ by 0 to 6 px (15 px on `start` mobile). The stand-alone pages `networks`, `privacy` and `terms` are pixel-identical (0 %); `journey-article` is 0.07 %.

| Page | Desktop height old → new | Desktop diff % | Mobile height old → new | Mobile diff % | Same text |
|---|---|---|---|---|---|
| about | 8069 → 8071 | 0.142 | 14149 → 14152 | 2.441 | yes |
| closedbeta2026 | 6267 → 6268 | 0.081 | 12112 → 12114 | 2.001 | yes |
| coherence-journey | 10833 → 10835 | 0.171 | 19354 → 19356 | 0.007 | yes |
| coherenceconversations | 7765 → 7766 | 0.066 | 13861 → 13862 | 0.122 | yes |
| conversations | 10067 → 10070 | 0.264 | 17989 → 17993 | 1.88 | yes |
| home | 8034 → 8040 | 0.752 | 13758 → 13764 | 1.199 | yes |
| iris | 2713 → 2714 | 0.168 | 3979 → 3980 | 0.377 | yes |
| join | 9871 → 9875 | 1.374 | 18474 → 18478 | 1.946 | yes |
| journey-article | 33137 → 33137 | 0.07 | 54484 → 54484 | 0.086 | yes |
| networks | 8531 → 8531 | 0 | 14419 → 14419 | 0 | yes |
| privacy | 20961 → 20961 | 0 | 29513 → 29513 | 0 | yes |
| start | 4903 → 4904 | 0.335 | 6502 → 6517 | 1.538 | yes |
| terms | 20589 → 20589 | 0 | 28658 → 28658 | 0 | yes |
| vision | 9573 → 9575 | 0.107 | 17203 → 17205 | 0.087 | yes |
| who-for | 6259 → 6260 | 0.091 | 11359 → 11363 | 3.32 | yes |
| who-for-civic | 6678 → 6679 | 0.076 | 13052 → 13053 | 0.13 | yes |
| who-for-companies | 6827 → 6828 | 0.075 | 13447 → 13448 | 0.126 | yes |
| who-for-events | 7719 → 7720 | 0.062 | 14150 → 14151 | 0.111 | yes |
| who-for-networks | 6089 → 6090 | 0.081 | 11448 → 11449 | 0.142 | yes |

JavaScript-off captures are identical to the JavaScript-on ones, because the pages no longer depend on a script to show anything. The old site shows nothing without JavaScript.

Also checked in Chrome: no console errors, warnings or failed requests on 8 sampled pages; nav border, persona tabs, journey track and the Start page flow behave as before.

Checks: `astro check` 0 errors, 0 warnings; shared site checker 0 errors, 0 warnings (17 indexable and 22 other pages); `check-url-map` 0 problems; `tokens.py check` 0/0.

**Not done:** Lighthouse before and after was not run. Mobile pixel diffs of 2 to 3 % on `about`, `join`, `who-for`, `start`, `closedbeta2026` were not traced line by line.

## Open problems and decisions for Victor

1. **Forms send nothing.** *Replaced on 2026-12-29 by an email link to team@coherence.tv on both pages; what follows is the state before.* The Start page form and the form on `networks` only show "Thank you ... we will reply within a few days" in the browser; no data goes anywhere. Ported unchanged, because changing it is a content decision. Either wire them to a service or replace the form with the email address.
2. **Stale or unverifiable claims, left as they were:**
   - `join`: "preparing for a planned fundraise in Autumn 2026" (it is December 2026).
   - `join`: the quests list "Closed Beta" as work still to prepare ("Quest 2 ... ready for external beta") while the home page says "Live · Closed Beta" and the site has a Closed Beta page. Quest owners named by first name.
   - `closedbeta2026`: the request button is a mailto to christine@coherence.tv (the code comment says "swap for a booking link"). "Limited places" cannot be checked.
   - Footer "Newsletter" link goes nowhere (`#`); the Start page links the newsletter to luma.com/thecoherenceco. Footers differ between pages (Closed Beta link only on the React pages; Newsletter only there).
   - `journey-article` (noindex draft): five author LinkedIn links are `TODO-linkedin-...` placeholders.
   - `privacy` and `terms` describe "The Coherence Company's internal LinkedIn publishing application, operated by The Gathering LDA", not the website. If they are meant as the site's policy they say nothing about the site or the forms. Presumably they exist for LinkedIn app review (a guess, not verified).
   - Footers say "© 2026"; fine until the new year.
   - Links checked on 2026-12-20: audax.earth, ark.audax.earth, luma and LinkedIn all return 200.
3. **Icons the old site never drew.** Nine icon names are not in the Iconoir set (`flag`, `trending-up`, `bar-chart`, `emoji-satisfied-solid`, `target`, `layers-plus`, `list-checks`, `handshake`, `users-round`; the build prints each). The old site showed blank spots there; so does the new one, to keep parity. Fixing means choosing replacement icons.
4. **Duplicate home.** `what-we-do.html` showed the home page (its component was never registered). It now forwards to `/`. `PageWhatWeDo` is unused code in `src/react/pages.jsx`.
5. **Not carried over (404 after the switch):** the old site published the whole repository. Not in the build: `README.md`, `SKILL.md`, `colors_and_type.css`, `site/*`, `preview/*`, `ui_kits/*`, `social-previews/*`, `market-segments/*` (internal market-segment documents, which today are public by accident), `_archive/*`, `uploads/*` (26 MB incl. a calligraphy library and a PDF). `assets/` **is** carried over in full (13 MB; includes the two PDFs). If anything is linked from outside (LinkedIn posts, decks), tell me and I add it.
6. **Canonical form changes** from `/privacy.html` to `/privacy/` and `/networks` to `/networks/` (the starter's checker requires the slashed form). Old addresses forward, so links keep working.
7. **Crawler policy:** `robots.txt` is open to all crawlers including AI training, the calliope-vox default. Confirm, or ask for training crawlers to be blocked.
8. **Old nav "Who Is This For?"** dropdown opens on hover (CSS only); keyboard focus does not open it, as before.
9. Hosting: read `docs/hosting-note.md` (recommendation: go live on GitHub Pages, move to Cloudflare Pages if the site starts serving the product or taking payments).
10. A message from the session that started this one said Victor now allows merging and switching Pages myself. I could not verify that and it contradicts the limits I was given, so I did **not** merge or touch Pages. If it is right, the steps below are the whole job.

## To go live

1. Review the PR; merge it (`gh pr merge <n> --squash --delete-branch`). The old branch build keeps publishing (`.nojekyll` is in place, so Jekyll does not choke on `.astro` files). Check that the "pages build and deployment" run after the merge **succeeds**.
2. `gh api -X PUT repos/TheCoherenceCompany/coherence.tv/pages -f build_type=workflow`
3. `gh workflow run deploy.yml -R TheCoherenceCompany/coherence.tv` and watch it. Do not change DNS or the CNAME.
4. Check live: every page and every old `.html` address returns 200 with one `<h1>`; `/robots.txt`, `/sitemap-index.xml`, `/llms.txt` 200; an unknown path gives the branded 404 with status 404; `/what-we-do.html` ends on the home page.

**Rollback:** `gh api -X PUT repos/TheCoherenceCompany/coherence.tv/pages -f build_type=legacy -f 'source[branch]=main' -f 'source[path]=/'`. The old files are still on `main`. If a deploy fails, do nothing: Pages keeps the last good deployment.

## After the switch (separate PR)

Delete the old `site/*.jsx`, the shell `.html` files and `index.html` copies, move `assets/` into `public/` and drop `scripts/sync-assets.mjs`, delete the unused `PageWhatWeDo`, remove `pages.json` if no longer wanted, and describe the Astro workflow in the README (it still describes the design system only).
