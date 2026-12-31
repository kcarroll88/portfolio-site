#!/usr/bin/env node
// Build, preview or deploy keenancarroll.com on Cloudflare (free Workers plan).
//
//   node scripts/cloudflare.mjs build    static pages into /tmp/kp-cf-build/out
//   node scripts/cloudflare.mjs dev      build, then `wrangler dev` on http://localhost:8787
//   node scripts/cloudflare.mjs deploy   build, then `wrangler deploy` (goes LIVE)
//
// Like export-static.mjs, the build runs in a scratch copy under /tmp: ~/Documents
// is iCloud-synced and builds there hit random EPERM errors. The copy drops
// src/app/api (a static export can't hold it); cloudflare/worker.ts serves the chat.
// Extra args after the command go to wrangler (e.g. `dev --port 8790`).
import { execSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const [cmd = 'build', ...extra] = process.argv.slice(2);
if (!['build', 'dev', 'deploy'].includes(cmd)) {
  console.error('usage: node scripts/cloudflare.mjs build|dev|deploy [wrangler args]');
  process.exit(2);
}
const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const work = process.env.KP_CF_WORK || '/tmp/kp-cf-build';
const run = (c, cwd, env) => execSync(c, { cwd, stdio: 'inherit', env: { ...process.env, ...env } });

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
if (cmd !== 'build') run(`npx wrangler ${cmd} ${extra.join(' ')}`, work);
