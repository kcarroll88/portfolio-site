#!/usr/bin/env node
// keenancarroll.com's visitor numbers, read from the Worker (cloudflare/stats.ts).
//
//   npm run stats                     the last 14 days, as a table
//   npm run stats -- --days 30        more days (up to 90)
//   npm run stats -- --json           the Worker's JSON as is (what HQ's Morning Review reads)
//   npm run stats -- --url http://localhost:8791   a local `npm run cf:dev` instead of the live Worker
//   npm run stats -- --init           make the read key (~/.config/keenancarroll/stats.json) if missing
//
// The read key lives in ~/.config/keenancarroll/stats.json ({ "url", "token" }, mode 600), outside
// the repo; `npm run cf:deploy` uploads the token to Cloudflare as the STATS_TOKEN secret.
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

export const CONFIG = process.env.KP_STATS_CONFIG || path.join(os.homedir(), '.config/keenancarroll/stats.json');
const LIVE = 'https://keenan-portfolio.long-sun-fe66.workers.dev';

const args = process.argv.slice(2);
const opt = (name) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : undefined;
};

if (args.includes('--init')) {
  if (fs.existsSync(CONFIG)) {
    console.log(`already there: ${CONFIG}`);
  } else {
    fs.mkdirSync(path.dirname(CONFIG), { recursive: true, mode: 0o700 });
    fs.writeFileSync(CONFIG, JSON.stringify({ url: LIVE, token: crypto.randomBytes(24).toString('base64url') }, null, 1) + '\n', { mode: 0o600 });
    console.log(`made ${CONFIG}; the next \`npm run cf:deploy\` uploads its token`);
  }
  process.exit(0);
}

if (!fs.existsSync(CONFIG)) {
  console.error(`no read key: run \`npm run stats -- --init\` (makes ${CONFIG})`);
  process.exit(2);
}
const cfg = JSON.parse(fs.readFileSync(CONFIG, 'utf8'));
const base = (opt('--url') || cfg.url || LIVE).replace(/\/$/, '');
const days = opt('--days') || '14';
const r = await fetch(`${base}/api/stats/?days=${encodeURIComponent(days)}`, { headers: { Authorization: `Bearer ${cfg.token}` }, signal: AbortSignal.timeout(20_000) });
if (!r.ok) {
  console.error(`${base} answered ${r.status}${r.status === 401 ? ' (the Worker has no STATS_TOKEN, or another one: run npm run cf:deploy)' : r.status === 404 ? ' (analytics not deployed yet)' : ''}`);
  process.exit(1);
}
const j = await r.json();
if (args.includes('--json')) {
  console.log(JSON.stringify(j, null, 1));
  process.exit(0);
}
const kinds = [...new Set(j.days.flatMap((d) => Object.keys(d.clicks)))].sort();
console.log(`${j.site}, ${j.days.length} days to ${j.asOf} (${j.timeZone} days)\n`);
console.log(['date      ', 'visitors', 'views', ...kinds].join('\t'));
for (const d of j.days) console.log([d.date, d.visitors, d.views, ...kinds.map((k) => d.clicks[k] || 0)].join('\t'));
console.log(`\ntotal: ${j.totals.visitors} visitors, ${j.totals.views} views; clicks ${JSON.stringify(j.totals.clicks)}`);
const list = (title, rows) => console.log(`${title}: ${rows.length ? rows.map((x) => `${x.key} ${x.count}`).join(', ') : 'none'}`);
list('top pages', j.topPages);
list('countries', j.countries);
list('referrers', j.referrers);
