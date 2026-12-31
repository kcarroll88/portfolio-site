#!/usr/bin/env node
// Builds a static copy of the site that opens straight from disk
// (file://.../static-export/index.html), with no inline <script> tags, so it
// works in previewers whose CSP blocks inline scripts.
//
// The build runs in a scratch copy under /tmp: ~/Documents is iCloud-synced and
// builds there hit random EPERM errors, and the copy lets us drop the /api route,
// which a static export cannot include. The chat box therefore cannot answer in
// the export; everything else is the real site.
import { execSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const work = '/tmp/kp-static-export';
const dest = path.join(repo, 'static-export');
const run = (cmd, cwd) => execSync(cmd, { cwd, stdio: 'inherit' });

// 1. Copy the tracked files (working-tree contents) into the scratch dir,
//    keeping its node_modules when the lockfile has not changed.
fs.mkdirSync(work, { recursive: true });
for (const entry of fs.readdirSync(work)) {
  if (entry !== 'node_modules') fs.rmSync(path.join(work, entry), { recursive: true, force: true });
}
run(`git ls-files -z | tar cf - --null -T - | tar xf - -C ${work}`, repo);
const lock = fs.readFileSync(path.join(work, 'package-lock.json'));
const lockHash = createHash('sha256').update(lock).digest('hex');
const stamp = path.join(work, 'node_modules', '.lock-hash');
if (!fs.existsSync(stamp) || fs.readFileSync(stamp, 'utf8') !== lockHash) {
  run('npm ci --no-audit --no-fund', work);
  fs.writeFileSync(stamp, lockHash);
}

// 2. Static export without the server-only API route.
fs.rmSync(path.join(work, 'src/app/api'), { recursive: true, force: true });
fs.rmSync(path.join(work, 'static-export'), { recursive: true, force: true });
execSync('npx next build', { cwd: work, stdio: 'inherit', env: { ...process.env, STATIC_EXPORT: '1' } });

// 3. Turn the placeholder asset prefix (next.config.mjs) into relative paths.
//    HTML and JS resolve against the page; CSS sits in _next/static/css/.
const out = path.join(work, 'out');
const prefix = '/__kp_static__/_next/';
const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]);
for (const file of walk(out)) {
  if (!/\.(html|js|css|txt)$/.test(file)) continue;
  const text = fs.readFileSync(file, 'utf8');
  if (!text.includes('/__kp_static__')) continue;
  // Pages at any depth (articles/<slug>/index.html) get a <base> pointing at out/
  // in step 3b, so every page resolves assets like the top one does.
  const to = file.endsWith('.css') ? '../../' : './_next/';
  const bare = '.';
  // The bare prefix also appears in the RSC payload ("assetPrefix").
  fs.writeFileSync(file, text.replaceAll(prefix, to).replaceAll('/__kp_static__', bare));
}

// 3b. Site links are root-absolute (/articles/, /#services); on file:// they
//     must name an index.html. Nested pages get <base href="../../"> so these
//     links, the assets and webpack's runtime chunk loads all resolve from out/.
for (const file of walk(out)) {
  if (!file.endsWith('.html')) continue;
  const up = '../'.repeat(path.relative(out, path.dirname(file)).split(path.sep).filter(Boolean).length);
  let html = fs.readFileSync(file, 'utf8').replace(/href="\/(?!\/|_next\/)([^"#?]*)([^"]*)"/g, (whole, p, rest) => {
    if (p && !p.endsWith('/') && path.extname(p)) return `href="${p}${rest}"`;
    const dir = p && !p.endsWith('/') ? `${p}/` : p;
    return `href="${dir}index.html${rest}"`;
  });
  // Root-absolute media (the featured card's film and poster) resolve from out/ too.
  html = html.replace(/\b(src|poster)="\/(?!\/|_next\/)/g, '$1="');
  if (up) html = html.replace('<head>', `<head><base href="${up}">`);
  fs.writeFileSync(file, html);
}

// 4. Move every inline script into its own file under _inline/.
fs.mkdirSync(path.join(out, '_inline'), { recursive: true });
const htmlFiles = walk(out).filter((f) => f.endsWith('.html'));
for (const abs of htmlFiles) {
  const rel = path.relative(out, abs);
  const base = rel.replace(/\.html$/, '').replaceAll(path.sep, '__');
  let n = 0;
  let html = fs.readFileSync(abs, 'utf8');
  html = html.replace(/<script((?:(?!\bsrc=)[^>])*)>([\s\S]*?)<\/script>/g, (whole, attrs, body) => {
    if (!body.trim() || /type="application\/(ld\+)?json"/.test(attrs)) return whole;
    const name = `_inline/${base}-${n++}.js`;
    fs.writeFileSync(path.join(out, name), body);
    return `<script${attrs} src="./${name}"></script>`;
  });
  fs.writeFileSync(abs, html);
}

// 5. Replace the committed export.
fs.rmSync(dest, { recursive: true, force: true });
fs.cpSync(out, dest, { recursive: true });
console.log(`\nStatic export: ${path.join(dest, 'index.html')}`);
