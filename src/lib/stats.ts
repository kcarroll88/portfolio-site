// keenancarroll.com's own visitor analytics, the parts the browser and the
// Worker share. No cookies and nothing stored in the browser: the Worker counts
// a visitor by a one-way hash of (IP, browser, day, a salt it throws away the
// next day), so nobody can be followed from one day to the next.
//
// The page sends small text/plain beacons:
//   { t: 'pv', p: '/raleigh/', r: 'google.com' }   a page view (r = referring site, if another site)
//   { t: 'click', k: 'book', p: '/' }               a tracked click (CLICK_KINDS)
// to STATS_ENDPOINT (see statsEndpoint). Reading the numbers back needs the
// STATS_TOKEN: GET /api/stats/?days=14 with "Authorization: Bearer <token>",
// or `npm run stats` (scripts/stats.mjs).

/** What a tracked click can be. Anything else is dropped by the Worker. */
export const CLICK_KINDS = [
  'book', // "Book a free intro call" (Cal.com link, or the email fallback)
  'hire', // "Hire me on contract" (the contract-work email)
  'hire-nav', // the "Hire me" link in the menu
  'raleigh', // the Raleigh setups' own email/booking button
  'email', // the plain hello@ address
  'linkedin',
  'github',
  'chat', // a home-page chat started (its first message)
] as const;
export type ClickKind = (typeof CLICK_KINDS)[number];

/** Hosts whose visits count. Anything else (local previews, the WispOS drawer, file://) sends nothing. */
export const COUNTED_HOSTS = ['keenancarroll.com', 'www.keenancarroll.com', 'keenan-portfolio.long-sun-fe66.workers.dev'];

/** The Cloudflare Worker that keeps the numbers (the site may be served from Vercel, so always this one). */
export const STATS_WORKER = 'https://keenan-portfolio.long-sun-fe66.workers.dev';

/** Where a page on `host` sends its beacons, or null when it shouldn't send any. */
export function statsEndpoint(host: string): string | null {
  if (COUNTED_HOSTS.includes(host)) return `${STATS_WORKER}/api/hit/`;
  // `npm run cf:dev` (wrangler dev on localhost) counts into its own local store.
  if (host === 'localhost' || host === '127.0.0.1') return '/api/hit/';
  return null;
}

/** A page path as counted: no query or hash, trailing slash, lowercase, at most 100 characters. */
export function cleanPath(p: string): string | null {
  const path = (p || '').split(/[?#]/)[0].toLowerCase().replace(/\/index\.html$/, '/');
  const withSlash = path.endsWith('/') ? path : `${path}/`;
  if (!/^\/[a-z0-9\-/._]*$/.test(withSlash) || withSlash.length > 100 || withSlash.includes('..')) return null;
  return withSlash;
}

/** A referring site's bare host (no www.), or null. */
export function cleanRef(r: string): string | null {
  const host = (r || '').toLowerCase().replace(/^www\./, '');
  return /^[a-z0-9.-]{1,80}$/.test(host) && host.includes('.') ? host : null;
}
