<img width="1473" height="893" alt="Screenshot 2026-04-05 at 11 49 57 AM" src="https://github.com/user-attachments/assets/16009e55-572e-4a9d-8699-290c06e90cd3" />



# Keenan Carroll — Portfolio

Personal portfolio site built with Next.js, featuring an embedded AI chat powered by Claude.

## Tech Stack

- **Framework** — Next.js 14 (App Router)
- **Styling** — Tailwind CSS, Framer Motion
- **AI Chat** — Anthropic Claude (Haiku), streaming via ReadableStream
- **Language** — TypeScript

## Features

- Animated particle canvas background
- Streaming AI chat with markdown rendering and in-memory rate limiting
- Sections: Hero, Services, How it works, Work (projects), Articles, About, Experience, Skills, FAQ, Contact
- Articles at `/articles/` — Markdown in `src/lib/articles.ts` (add an object to publish one; the index, home preview and sitemap follow)
- SEO: per-page metadata and canonicals, JSON-LD (ProfessionalService, Person, FAQPage, BlogPosting), `sitemap.xml`, `robots.txt`, generated Open Graph image
- Site-wide facts (email, booking link, nav) in `src/lib/site.ts`; set `BOOK_HREF` to a Calendly/Cal.com link to switch every "Book" button
- Custom cursor and glass-morphism UI

## Getting Started

1. Clone the repo
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy the env example and add your API key:
   ```bash
   cp .env.local.example .env.local
   ```
4. Run the dev server:
   ```bash
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

| Variable | Description |
|---|---|
| `ANTHROPIC_API_KEY` | Your Anthropic API key |

## Deployment

### Hosting on Cloudflare (free plan)

The site can run on Cloudflare Workers' free plan instead of Vercel. Every page is a
static file (free, unlimited); only the chat, `POST /api/chat/`, runs as a small Worker
(`cloudflare/worker.ts`, about 40 KB, free up to 100,000 requests a day). The Worker and
the Next.js route share one chat handler, `src/lib/chat.ts`. Config: `wrangler.jsonc`.

```bash
npm run cf:build    # static pages into /tmp/kp-cf-build/out
npm run cf:dev      # build, then wrangler dev on http://localhost:8787 (chat keys from .env.local)
npm run cf:deploy   # build, then wrangler deploy: this goes LIVE
```

Going live the first time:

1. Secrets, once: `npx wrangler secret put ANTHROPIC_API_KEY` (and `CAL_API_KEY`,
   `CAL_EVENT_TYPE_ID` for real calendar booking). `NEXT_PUBLIC_BOOK_URL` is read from
   `.env.local` at build time.
2. `npm run cf:deploy`. The site is then live at `keenan-portfolio.<account>.workers.dev`
   (first deployed 31 Dec 2026: https://keenan-portfolio.long-sun-fe66.workers.dev); check it there.
   In a worktree, put the `NEXT_PUBLIC_*` lines in its own `.env.local` first, or the Book
   buttons won't get the Cal.com link.
3. Domain (the dashboard, logged in: wrangler's login can't create zones or DNS records): Add a domain → `keenancarroll.com` (Free plan).
   Check that it imported the Google Workspace MX, SPF and google-site-verification
   records, then at Wix (where the domain's nameservers are today) switch the
   nameservers to the two Cloudflare gives you.
4. `npm run cf:domains` attaches `keenancarroll.com` and `www.keenancarroll.com` to the
   Worker as custom domains (Cloudflare makes their DNS records; mail records are left alone).
   A hostname that still has its own A/CNAME record is refused: delete that record in the
   dashboard (DNS → Records) first, then run it again. Done 31 Dec 2026 for `www`; the
   apex waits on the old Vercel A record `216.198.79.1` being deleted.
5. When the domain is on Cloudflare, disconnect the Vercel project so pushes to `main`
   stop deploying there.

### Visitor numbers

The site counts its own visitors. There are no cookies, nothing is stored in the browser and
no third party is involved. Every page view and every click on the buttons that matter (Book a
call, Hire me, the Raleigh button, email, LinkedIn, GitHub, a chat started) sends a small beacon
to the Worker (`src/components/Analytics.tsx`, `src/lib/stats.ts`). The Worker keeps daily counts
in one SQLite Durable Object (`cloudflare/stats.ts`, free plan): unique visitors, page views per
page, clicks per button, and new visitors by country and referring site. Days are Raleigh days.
A visitor is a one-way hash of the IP, the browser and a salt that is dropped after two days, so
nobody can be followed from one day to the next. Bots and headless browsers are not counted.
Pages served from Vercel send their beacons to the Worker too, so one place has every number.

```bash
npm run stats -- --init     # once: makes the read key, ~/.config/keenancarroll/stats.json (mode 600)
npm run cf:deploy           # uploads that key as the STATS_TOKEN secret with the new version
npm run stats               # the last 14 days as a table; --days 30, --json
curl -H "Authorization: Bearer <token>" https://keenan-portfolio.long-sun-fe66.workers.dev/api/stats/?days=14
```

HQ's Morning Review reads the same JSON (wisp-store `tools/morning-numbers.mjs`, tile
"Contract work · keenancarroll.com · Site visitors").

### Vercel (the old host)

Still works unchanged: pushes to `main` deploy there. Add `ANTHROPIC_API_KEY` under **Settings → Environment Variables** in the Vercel project.
