/* The page registry: one entry per page. Title, description and share-card text are the
   old pages' own (copied verbatim from the live <head>s; nothing reworded). `ogTitle` and
   `ogDescription` appear where the old page declared Open Graph text that differs from its
   <title> and description. `noindex` pages are kept out of the sitemap and llms.txt.
   `legacy` is the old address (a .html file or an extensionless name) that now forwards. */

export interface Route {
  title: string;
  description: string;
  ogTitle?: string;
  ogDescription?: string;
  group?: string;
  noindex?: boolean;
  image?: string;
  imageAlt?: string;
  type?: 'website' | 'article';
  /** window.PAGE of the old React app, used to mark the active nav link. */
  spa?: string;
  /** Old address(es), site-relative, that forward here. */
  legacy: string[];
}

export const ROUTES = {
  home: {
    title: "The Coherence Company · Activate the people in your event before they arrive",
    description: "AI-supported collaboration infrastructure for events, organizations, networks, and civic ecosystems. The first product: Coherence Conversations Event.",
    ogTitle: "The Coherence Company · Humans and AI, wiser together.",
    ogDescription: "AI-supported collaboration that helps groups turn dialogue into shared intelligence, useful relationships, and coordinated action. Guided conversations, AI Guides, and sensemaking tools.",
    group: "About",
    spa: "home",
    legacy: ["/index.html"],
  },
  about: {
    title: "About The Coherence Company | Humans and AI, Wiser Together",
    description: "The Coherence Company builds Coherence Conversations, AI Guides, and collaboration practices that help groups turn dialogue into shared intelligence, useful relationships, and coordinated action.",
    group: "About",
    spa: "about",
    legacy: ["/about.html"],
  },
  vision: {
    title: "Vision · The Coherence Company",
    description: "The Coherence Company is building collaboration infrastructure for the AI age: Coherence Conversations, AI Guides, practices, and protocols that help humans and AI become wiser together.",
    group: "About",
    spa: "vision",
    legacy: ["/vision.html"],
  },
  "coherence-journey": {
    title: "The Coherence Journey | The Coherence Company",
    description: "The Coherence Journey maps how groups move from first contact to shared action — from Discover and Connect through Converge, Seed, and Build.",
    group: "About",
    spa: "coherence-journey",
    legacy: ["/coherence-journey.html"],
  },
  conversations: {
    title: "Coherence Conversations · Dialogue into Sensemaking, Matchmaking and Action",
    description: "Coherence Conversations turns guided one-to-one dialogue into shared intelligence, relevant matches, and practical next steps for events, organizations, networks, and civic ecosystems.",
    ogDescription: "Coherence Conversations turns guided one-to-one dialogue into shared intelligence, relevant matches, and practical next steps.",
    group: "Product",
    spa: "conversations",
    legacy: ["/conversations.html"],
  },
  coherenceconversations: {
    title: "Coherence Conversations Event · The Coherence Company",
    description: "Activate the people in your event before they arrive. Guided conversations and AI-supported synthesis for richer gatherings.",
    group: "Product",
    spa: 'event',
    legacy: ["/coherenceconversations.html"],
  },
  iris: {
    title: "IRIS by The Coherence Company | Humans and AI, Wiser Together",
    description: "IRIS by The Coherence Company is the publishing layer for Coherence Conversations — turning recorded, consented conversations into shared recordings on YouTube, LinkedIn, and beyond.",
    group: "Product",
    spa: "iris",
    legacy: ["/iris.html"],
  },
  closedbeta2026: {
    title: "Closed Beta · The Coherence Company",
    description: "Host a Coherence Conversations event. An invitation to the Closed Beta, a concierge program for the first hosts. We equip you with templates and onboarding to activate your community, network, or event.",
    ogDescription: "Host a Coherence Conversations event. An invitation to the Closed Beta, a concierge program for the first hosts.",
    group: "Product",
    spa: "closedbeta2026",
    legacy: ["/closedbeta2026.html"],
  },
  "who-for": {
    title: "Who It's For | The Coherence Company",
    description: "Coherence Conversations helps events, organizations, networks, and civic ecosystems turn dialogue into shared intelligence, relevant connections, and coordinated action.",
    group: "Who it's for",
    spa: "who-for",
    legacy: ["/who-for.html"],
  },
  "who-for-events": {
    title: "Event Organizers · The Coherence Company",
    description: "Pre-event network activation for conferences, summits, retreats, and gatherings where connection matters.",
    group: "Who it's for",
    spa: "who-for-events",
    legacy: ["/who-for-events.html"],
  },
  "who-for-companies": {
    title: "Companies & AI-Native Orgs · The Coherence Company",
    description: "Coherence Conversations Event for company offsites, onboarding, mission alignment, and distributed team coordination.",
    group: "Who it's for",
    spa: "who-for-companies",
    legacy: ["/who-for-companies.html"],
  },
  "who-for-networks": {
    title: "Ecosystems & Communities · The Coherence Company",
    description: "Activate members before gatherings, programs, and community moments.",
    group: "Who it's for",
    spa: "who-for-networks",
    legacy: ["/who-for-networks.html"],
  },
  "who-for-civic": {
    title: "Civic Ecosystems · The Coherence Company",
    description: "Sensemaking infrastructure for civic collaboration, stakeholder convening, and public dialogue.",
    group: "Who it's for",
    spa: "who-for-civic",
    legacy: ["/who-for-civic.html"],
  },
  join: {
    title: "Join Us · The Coherence Company",
    description: "Help us build Coherence Conversations Event and the collaboration infrastructure behind it. Early contributors invited.",
    ogDescription: "Help us build Coherence Conversations and the collaboration infrastructure behind it. Early contributors invited.",
    group: "Get involved",
    spa: "join",
    legacy: ["/join.html"],
  },
  start: {
    title: "Start a Conversation · The Coherence Company",
    description: "Pilot Coherence Conversations Event, join the build, partner with us, or explore investment. Start with a conversation.",
    ogDescription: "Pilot Coherence Conversations, join the build, partner with us, or explore investment. Start with a conversation.",
    group: "Get involved",
    spa: "start",
    legacy: ["/start.html"],
  },
  privacy: {
    title: "Privacy Policy · The Coherence Company",
    description: "Privacy Policy for The Coherence Company's internal LinkedIn publishing application, operated by The Gathering LDA.",
    ogDescription: "How The Gathering LDA, trading as The Coherence Company, collects, uses, stores, shares and protects personal data in connection with our internal LinkedIn publishing application.",
    group: "Legal",
    legacy: ["/privacy.html"],
  },
  terms: {
    title: "User Agreement and Terms of Use · The Coherence Company",
    description: "User Agreement and Terms of Use for The Coherence Company's internal LinkedIn publishing application, operated by The Gathering LDA.",
    ogDescription: "Terms governing access to and use of The Gathering LDA's internal LinkedIn publishing application, operated as The Coherence Company.",
    group: "Legal",
    legacy: ["/terms.html"],
  },
  networks: {
    title: "For networks and ecosystems · The Coherence Company",
    description: "The Coherence Conversation, agents for ecosystem building, and the consulting around them. For the people who run business networks, ecosystems, impact networks and their gatherings.",
    ogDescription: "A network whose members find the people they should work with and start things together, without the founders as the switchboard.",
    noindex: true,
    legacy: ["/networks", "/networks.html"],
  },
  "journey-article": {
    title: "Mapping the Coherence Journey: Collaboration in the exponential age",
    description: "An article on a human-first process for moving from first contact to committed collaboration in a complex world. The Coherence Company.",
    ogDescription: "An emergent, human-first process for moving from first contact to committed collaboration in a complex world.",
    noindex: true,
    type: 'article',
    image: '/assets/social/journey-article-og.png',
    imageAlt: 'Mapping the Coherence Journey',
    legacy: ["/journey-article", "/journey-article.html"],
  },
} satisfies Record<string, Route>;

export type RouteKey = keyof typeof ROUTES;

/** The key served at `/`. */
export const HOME: RouteKey = 'home';

/** `/<key>/` (home at `/`), plus `#section` when given. */
export const href = (key: RouteKey, section?: string): string =>
  (key === HOME ? '/' : `/${key}/`) + (section ? `#${section}` : '');

export const route = (key: RouteKey): Route => ROUTES[key];

export const ROUTE_KEYS = Object.keys(ROUTES) as RouteKey[];
