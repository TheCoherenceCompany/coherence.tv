/* The one place for facts about this site. Head, JSON-LD, robots.txt and llms.txt read from
   here. The look is not here: the live stylesheets (site/styles.css, colors_and_type.css)
   draw the pages; brand/tokens.json records the same brand for shared tools. */

export const site = {
  /** Production origin, no trailing slash. The shared workflows pass SITE_URL to the build. */
  url: 'https://coherence.tv',
  name: 'The Coherence Company',
  description: 'AI-supported collaboration infrastructure for events, organizations, networks, and civic ecosystems. The first product: Coherence Conversations Event.',
  lang: 'en',
  locale: 'en_US',
  /** 1200×630 share card. */
  defaultImage: '/assets/social/og-default.png',
  defaultImageAlt: 'The Coherence Company: Humans and AI, wiser together.',
  logo: '/assets/Logo-square.png',
  favicon: '/assets/coherence-logo.svg',
  twitter: '@coherencetv',
  organization: {
    name: 'The Coherence Company',
    sameAs: ['https://www.linkedin.com/company/the-coherence-company/'] as string[],
  },
  /** 'open' allows every crawler, including AI training crawlers (the calliope-vox default).
      Victor to confirm for this site; see docs/astro-migration-status.md. */
  robots: 'open' as 'open' | 'closed',
  /** The old site had no hash routes. */
  hashForward: {} as Record<string, string>,
} as const;

export type Site = typeof site;
