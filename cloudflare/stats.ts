// keenancarroll.com's visitor numbers, kept by the Worker in one SQLite-backed
// Durable Object (free Workers plan). See src/lib/stats.ts for what the page sends.
//
//   POST /api/hit/            a beacon from a page (no auth; validated and bot-filtered)
//   GET  /api/stats/?days=14  the numbers, JSON (needs "Authorization: Bearer <STATS_TOKEN>")
//
// Days are Raleigh days (America/New_York), the owner's own calendar.
// Stored per day: unique visitors, page views per page, clicks per kind,
// new visitors per country and per referring site. A visitor is a hash of
// (salt of the day, IP, browser); the salt is random and dropped after two days,
// and so are the hashes, so a visitor can't be followed across days.
import { CLICK_KINDS, cleanPath, cleanRef } from '../src/lib/stats';

export const TZ = 'America/New_York';
const MAX_DAYS = 90;
const BOT = /bot|crawl|spider|slurp|headless|lighthouse|pagespeed|preview|facebookexternalhit|embedly|curl|wget|python|node-fetch|undici|axios|go-http|java\/|httpclient|monitor|uptime/i;
const ORIGINS = /^(https:\/\/(www\.)?keenancarroll\.com|https:\/\/keenan-portfolio\.long-sun-fe66\.workers\.dev|http:\/\/(localhost|127\.0\.0\.1)(:\d+)?)$/;

export type StatsEnv = { STATS: DurableObjectNamespaceLike; STATS_TOKEN?: string };
type DurableObjectNamespaceLike = { idFromName(n: string): unknown; get(id: unknown): { fetch(req: Request): Promise<Response> } };
type SqlLike = { exec(q: string, ...b: unknown[]): { toArray(): Record<string, unknown>[] } };
type StateLike = { storage: { sql: SqlLike } };

/** YYYY-MM-DD in Raleigh for `ms`. */
export function raleighDay(ms: number): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(ms));
}

async function sha(s: string): Promise<string> {
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
  return Array.from(new Uint8Array(d).slice(0, 12)).map((b) => b.toString(16).padStart(2, '0')).join('');
}

const noContent = (extra: Record<string, string> = {}) => new Response(null, { status: 204, headers: { 'Access-Control-Allow-Origin': '*', ...extra } });

/** The Worker's side: checks the request, then hands it to the one Stats object. */
export async function handleStats(req: Request, env: StatsEnv, pathname: string): Promise<Response> {
  const obj = env.STATS.get(env.STATS.idFromName('keenancarroll.com'));
  if (pathname.startsWith('/api/hit')) {
    if (req.method === 'OPTIONS') return noContent({ 'Access-Control-Allow-Methods': 'POST', 'Access-Control-Allow-Headers': 'Content-Type' });
    if (req.method !== 'POST') return new Response('Method not allowed', { status: 405 });
    const origin = req.headers.get('Origin') || '';
    const ua = req.headers.get('User-Agent') || '';
    if (!ORIGINS.test(origin) || !ua || BOT.test(ua)) return noContent();
    const text = (await req.text()).slice(0, 600);
    let b: { t?: string; p?: string; k?: string; r?: string };
    try { b = JSON.parse(text); } catch { return noContent(); }
    const path = cleanPath(String(b.p || ''));
    if (!path) return noContent();
    const kind = b.t === 'pv' ? 'pv' : b.t === 'click' && (CLICK_KINDS as readonly string[]).includes(String(b.k)) ? String(b.k) : null;
    if (!kind) return noContent();
    const ip = req.headers.get('CF-Connecting-IP') || req.headers.get('X-Forwarded-For') || '0';
    const cf = (req as Request & { cf?: { country?: string } }).cf;
    const hit = { kind, path, ref: b.t === 'pv' ? cleanRef(String(b.r || '')) : null, country: (cf?.country || req.headers.get('CF-IPCountry') || 'XX').slice(0, 2).toUpperCase(), ip, ua: ua.slice(0, 300), at: Date.now() };
    await obj.fetch(new Request('https://stats/hit', { method: 'POST', body: JSON.stringify(hit) }));
    return noContent();
  }
  // /api/stats/
  if (req.method !== 'GET') return new Response('Method not allowed', { status: 405 });
  const auth = req.headers.get('Authorization') || '';
  if (!env.STATS_TOKEN || auth !== `Bearer ${env.STATS_TOKEN}`) return new Response('Unauthorized', { status: 401 });
  const days = Math.max(1, Math.min(MAX_DAYS, Number(new URL(req.url).searchParams.get('days')) || 14));
  return obj.fetch(new Request(`https://stats/read?days=${days}`));
}

/** The Durable Object that holds the counts. */
export class Stats {
  sql: SqlLike;
  constructor(state: StateLike) {
    this.sql = state.storage.sql;
    this.sql.exec(`CREATE TABLE IF NOT EXISTS counts (day TEXT, kind TEXT, key TEXT, n INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (day, kind, key));
      CREATE TABLE IF NOT EXISTS visitors (day TEXT, h TEXT, PRIMARY KEY (day, h));
      CREATE TABLE IF NOT EXISTS salts (day TEXT PRIMARY KEY, salt TEXT NOT NULL);`);
  }

  bump(day: string, kind: string, key: string) {
    this.sql.exec('INSERT INTO counts (day, kind, key, n) VALUES (?, ?, ?, 1) ON CONFLICT (day, kind, key) DO UPDATE SET n = n + 1', day, kind, key);
  }

  salt(day: string): string {
    const row = this.sql.exec('SELECT salt FROM salts WHERE day = ?', day).toArray()[0];
    if (row) return String(row.salt);
    const salt = crypto.randomUUID();
    this.sql.exec('INSERT INTO salts (day, salt) VALUES (?, ?)', day, salt);
    // Yesterday's salt and hashes are kept for visits that cross midnight; older ones go.
    this.sql.exec('DELETE FROM salts WHERE day < ?', raleighDay(Date.now() - 2 * 86_400_000));
    this.sql.exec('DELETE FROM visitors WHERE day < ?', raleighDay(Date.now() - 2 * 86_400_000));
    this.sql.exec('DELETE FROM counts WHERE day < ?', raleighDay(Date.now() - 400 * 86_400_000));
    return salt;
  }

  async fetch(req: Request): Promise<Response> {
    const url = new URL(req.url);
    if (url.pathname === '/hit') {
      const h = (await req.json()) as { kind: string; path: string; ref: string | null; country: string; ip: string; ua: string; at: number };
      const day = raleighDay(h.at);
      const id = await sha(`${this.salt(day)}|${h.ip}|${h.ua}`);
      const isNew = this.sql.exec('INSERT OR IGNORE INTO visitors (day, h) VALUES (?, ?) RETURNING h', day, id).toArray().length > 0;
      if (isNew) {
        this.bump(day, 'visitors', '');
        this.bump(day, 'country', h.country);
      }
      if (h.kind === 'pv') {
        this.bump(day, 'views', '');
        this.bump(day, 'page', h.path);
        if (h.ref) this.bump(day, 'ref', h.ref);
      } else {
        this.bump(day, 'click', h.kind);
      }
      return new Response(null, { status: 204 });
    }
    if (url.pathname === '/read') return Response.json(this.read(Number(url.searchParams.get('days')) || 14));
    return new Response('Not found', { status: 404 });
  }

  read(n: number) {
    const now = Date.now();
    const dates: string[] = [];
    for (let i = n - 1; i >= 0; i--) dates.push(raleighDay(now - i * 86_400_000));
    // Day-stepping by 24 h can repeat or skip a date at a DST change; keep it unique and ordered.
    const days = Array.from(new Set(dates));
    const rows = this.sql.exec('SELECT day, kind, key, n FROM counts WHERE day >= ? ORDER BY day', days[0]).toArray() as { day: string; kind: string; key: string; n: number }[];
    const byDay = new Map(days.map((d) => [d, { date: d, visitors: 0, views: 0, clicks: {} as Record<string, number>, pages: {} as Record<string, number> }]));
    const totals = { page: new Map<string, number>(), country: new Map<string, number>(), ref: new Map<string, number>(), click: new Map<string, number>() };
    for (const r of rows) {
      const d = byDay.get(r.day);
      if (!d) continue;
      const n = Number(r.n);
      if (r.kind === 'visitors') d.visitors = n;
      else if (r.kind === 'views') d.views = n;
      else if (r.kind === 'click') d.clicks[r.key] = n;
      else if (r.kind === 'page') d.pages[r.key] = n;
      if (r.kind in totals) {
        const m = totals[r.kind as keyof typeof totals];
        m.set(r.key, (m.get(r.key) || 0) + n);
      }
    }
    const top = (m: Map<string, number>, k = 10) => Array.from(m.entries()).sort((a, b) => b[1] - a[1]).slice(0, k).map(([key, count]) => ({ key, count }));
    const first = this.sql.exec('SELECT MIN(day) AS d FROM counts').toArray()[0];
    return {
      site: 'keenancarroll.com',
      timeZone: TZ,
      asOf: new Date(now).toISOString(),
      // The first day anything was counted: days before it are "not counting yet", not zero.
      since: first && first.d ? String(first.d) : null,
      days: Array.from(byDay.values()),
      totals: {
        visitors: Array.from(byDay.values()).reduce((s, d) => s + d.visitors, 0),
        views: Array.from(byDay.values()).reduce((s, d) => s + d.views, 0),
        clicks: Object.fromEntries(totals.click),
      },
      topPages: top(totals.page),
      countries: top(totals.country),
      referrers: top(totals.ref),
      notes: 'visitors = unique visitors per Raleigh day (no cookies; a visitor is not followed across days, so the range total adds days up). countries and referrers count new visitors.',
    };
  }
}
