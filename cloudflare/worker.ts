// Cloudflare Worker for keenancarroll.com (free Workers plan).
// The site itself is the static export in out/ (served by Cloudflare as static
// assets, which cost nothing and don't count as Worker requests). Only the
// home-page chat, POST /api/chat/, runs here, using the same code as the
// Next.js route.
import { handleChat } from '../src/lib/chat';

type Env = { ASSETS: { fetch(req: Request): Promise<Response> } };

export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    const { pathname } = new URL(req.url);
    if (pathname === '/api/chat/' || pathname === '/api/chat') {
      if (req.method !== 'POST') return new Response('Method not allowed', { status: 405, headers: { Allow: 'POST' } });
      return handleChat(req);
    }
    return env.ASSETS.fetch(req);
  },
};
