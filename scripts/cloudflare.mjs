#!/usr/bin/env node
// Build, preview or deploy keenancarroll.com on Cloudflare (free Workers plan).
//
//   node scripts/cloudflare.mjs build    static pages into /tmp/kp-cf-build/out
//   node scripts/cloudflare.mjs dev      build, then `wrangler dev` on http://localhost:8787
//   node scripts/cloudflare.mjs deploy   build, then `wrangler deploy` (goes LIVE; uploads STATS_TOKEN)
//
// Like export-static.mjs, the build runs in a scratch copy under /tmp: ~/Documents
// is iCloud-synced and builds there hit random EPERM errors. The copy drops
// src/app/api (a static export can't hold it); cloudflare/worker.ts serves the chat.
// Extra args after the command go to wrangler (e.g. `dev --port 8790`).
import { execSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const [cmd = 'build', ...extra] = process.argv.slice(2);
if (!['build', 'dev', 'deploy', 'domains'].includes(cmd)) {
  console.error('usage: node scripts/cloudflare.mjs build|dev|deploy|domains [wrangler args]');
  process.exit(2);
}
const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const work = process.env.KP_CF_WORK || '/tmp/kp-cf-build';
const run = (c, cwd, env) => execSync(c, { cwd, stdio: 'inherit', env: { ...process.env, ...env } });

//   node scripts/cloudflare.mjs domains  point keenancarroll.com and www at the
//   Worker (Workers Custom Domains; no build). Uses wrangler's login. Cloudflare
//   makes the DNS records itself; a hostname that still has its own A/CNAME
//   (the old Vercel A record on the apex) is refused until that record is
//   deleted in the dashboard (wrangler's login cannot edit DNS). Mail records
//   (MX, TXT, DKIM CNAMEs) are never touched.
if (cmd === 'domains') {
  const HOSTS = ['keenancarroll.com', 'www.keenancarroll.com'];
  const token = JSON.parse(execSync('npx wrangler auth token --json', { cwd: '/tmp', encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] })).token;
  const api = async (p, init = {}) => {
    const r = await fetch(`https://api.cloudflare.com/client/v4${p}`, {
      ...init,
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    });
    return r.json();
  };
  const zone = (await api('/zones?name=keenancarroll.com')).result?.[0];
  if (!zone) throw new Error('keenancarroll.com is not a zone in this Cloudflare account');
  console.log(`zone ${zone.name}: ${zone.status}, nameservers ${zone.name_servers.join(', ')}`);
  let failed = 0;
  for (const hostname of HOSTS) {
    const res = await api(`/accounts/${zone.account.id}/workers/domains`, {
      method: 'PUT',
      body: JSON.stringify({ hostname, service: 'keenan-portfolio', environment: 'production', zone_id: zone.id }),
    });
    if (res.success) console.log(`ok   ${hostname} -> keenan-portfolio`);
    else (failed++, console.log(`FAIL ${hostname}: ${res.errors.map((e) => e.message).join('; ')}`));
  }
  process.exit(failed ? 1 : 0);
}

// 1. Tracked files (working-tree contents) into the scratch dir; keep node_modules
//    while the lockfile is unchanged.
fs.mkdirSync(work, { recursive: true });
for (const entry of fs.readdirSync(work)) {
  if (entry !== 'node_modules' && entry !== '.wrangler') fs.rmSync(path.join(work, entry), { recursive: true, force: true });
}
run(`git ls-files -z --cached --others --exclude-standard | tar cf - --null -T - | tar xf - -C ${work}`, repo);
const lockHash = createHash('sha256').update(fs.readFileSync(path.join(work, 'package-lock.json'))).digest('hex');
const stamp = path.join(work, 'node_modules', '.lock-hash');
if (!fs.existsSync(stamp) || fs.readFileSync(stamp, 'utf8') !== lockHash) {
  run('npm ci --no-audit --no-fund', work);
  fs.writeFileSync(stamp, lockHash);
}

// 2. Public build settings (NEXT_PUBLIC_*, e.g. the Cal.com link for the Book
//    buttons) come from the repo's .env.local; secrets never leave it here.
const envLocal = path.join(repo, '.env.local');
if (fs.existsSync(envLocal)) {
  const pub = fs.readFileSync(envLocal, 'utf8').split('\n').filter((l) => /^\s*NEXT_PUBLIC_/.test(l));
  if (pub.length) fs.writeFileSync(path.join(work, '.env.production.local'), pub.join('\n') + '\n');
}

// 3. Static export of every page.
fs.rmSync(path.join(work, 'src/app/api'), { recursive: true, force: true });
run('npx next build', work, { STATIC_EXPORT: 'cloudflare' });
// Files without an extension get a content type from _headers (Cloudflare's
// static assets go by extension; the share image is just "opengraph-image").
fs.writeFileSync(path.join(work, 'out', '_headers'), '/opengraph-image\n  Content-Type: image/png\n');
console.log(`\nStatic site: ${path.join(work, 'out')}`);

// 4. Local dev copies the chat secrets from .env.local into .dev.vars for wrangler.
if (cmd === 'dev' && fs.existsSync(envLocal)) {
  const keep = /^\s*(ANTHROPIC_API_KEY|CHAT_MODEL|CAL_[A-Z_]+)\s*=/;
  const vars = fs.readFileSync(envLocal, 'utf8').split('\n').filter((l) => keep.test(l));
  fs.writeFileSync(path.join(work, '.dev.vars'), vars.join('\n') + '\n', { mode: 0o600 });
}
// 5. The visitor numbers' read key (scripts/stats.mjs --init): dev gets it in
//    .dev.vars, deploy uploads it as the STATS_TOKEN secret with the new version.
const statsCfg = process.env.KP_STATS_CONFIG || path.join(os.homedir(), '.config/keenancarroll/stats.json');
const statsToken = fs.existsSync(statsCfg) ? JSON.parse(fs.readFileSync(statsCfg, 'utf8')).token : null;
if (cmd === 'dev' && statsToken) fs.appendFileSync(path.join(work, '.dev.vars'), `STATS_TOKEN=${statsToken}\n`, { mode: 0o600 });
let secretsArg = '';
if (cmd === 'deploy') {
  if (!statsToken) console.log('No visitor-numbers read key (npm run stats -- --init): GET /api/stats/ will answer 401.');
  else {
    const file = path.join(work, '.stats-secret.json');
    fs.writeFileSync(file, JSON.stringify({ STATS_TOKEN: statsToken }), { mode: 0o600 });
    secretsArg = `--secrets-file ${file}`;
  }
}
try {
  if (cmd !== 'build') run(`npx wrangler ${cmd} ${secretsArg} ${extra.join(' ')}`, work);
} finally {
  fs.rmSync(path.join(work, '.stats-secret.json'), { force: true });
}
