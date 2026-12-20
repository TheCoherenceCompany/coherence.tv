# Hosting coherence.tv: GitHub Pages or Cloudflare Pages

Written 2026-12-20 for Victor. Evidence: **confirmed** = read on the vendor's page that day; **reported** = not read at the source.

## The restriction

GitHub's Pages limits page says: "GitHub Pages is not intended for or allowed to be used as a free web-hosting service to run your online business, e-commerce site, or any other website that is primarily directed at either facilitating commercial transactions or providing commercial software as a service (SaaS)." It adds that sites "shouldn't be used for sensitive transactions like sending passwords or credit card numbers". *Confirmed* (docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits).

It also lists soft limits: published site at most 1 GB, 100 GB bandwidth a month, 10 builds an hour, 10-minute deployment timeout. *Confirmed* (same page). coherence.tv is about 25 MB built and nowhere near them.

Cloudflare Pages' limits page lists no commercial-use clause; its free plan has 500 builds a month, 100 custom domains, and 20-minute build timeout. *Confirmed* (developers.cloudflare.com/pages/platform/limits). Cloudflare's terms of service were **not** read; treat "no commercial restriction" as *reported* until someone reads them.

## Does the restriction touch this site?

Today, probably not. The site is an information and brand site: it explains the company and its first product, and its calls to action are a mailto link (Closed Beta), a LinkedIn page, a Luma newsletter and two forms that send nothing yet. It takes no payments and runs no product. "Primarily directed at ... providing commercial SaaS" is the phrase to watch, because The Coherence Company is building SaaS (Coherence Conversations). The line is crossed if the site starts to serve the product (sign-in, bookings with payment, a dashboard) or becomes mainly a storefront. A marketing site for a commercial company is the common grey case; GitHub does not define it, so this is a judgement, not a ruling.

## Recommendation

1. **Go live on GitHub Pages first.** It is what the other calliope-vox sites use, the shared workflows target it, it needs no DNS change, and the content is informational. The rollback is one API call.
2. **Plan Cloudflare Pages as the home for the site once any of these happens:** the forms start taking real enquiries through a service on the site, a booking or payment step is added, or the site carries parts of the product. The Astro output is a plain `dist/` folder, so the move is a project connection, a build command (`npm run build`), the output folder (`dist`), and a DNS change (the CNAME to Pages becomes a Cloudflare record). Cloudflare also gives real redirects, so the forwarding pages for the old `.html` addresses could become proper 301s.
3. If Victor prefers no risk of a notice from GitHub at all, move now. Cost: one DNS change, to be done by Victor in the registrar or Cloudflare. This session did not touch Pages settings, DNS or the CNAME file.

Open for Victor: the Cloudflare terms of service (not read), and the choice between 2 and 3.
