'use client';

// Sends keenancarroll.com's visitor beacons (see src/lib/stats.ts): one per page
// view, and one per click on the buttons that matter (book, hire, email, ...).
// No cookies, no storage, nothing from a third party.
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { BOOK_HREF, EMAIL, GITHUB, HIRE_HREF, LINKEDIN } from '@/lib/site';
import { LOCAL_HREF } from '@/lib/raleigh';
import type { ClickKind } from '@/lib/stats';
import { statsEndpoint } from '@/lib/stats';

function send(body: Record<string, string>) {
  const url = statsEndpoint(window.location.hostname);
  if (!url) return;
  const data = JSON.stringify(body);
  try {
    // text/plain keeps it a simple request (no CORS preflight) to the Worker.
    if (navigator.sendBeacon && navigator.sendBeacon(url, new Blob([data], { type: 'text/plain' }))) return;
  } catch {}
  fetch(url, { method: 'POST', body: data, keepalive: true, mode: 'no-cors' }).catch(() => {});
}

/** The tracked kind of a link, or null. Raleigh first: it can share the booking link. */
function kindOf(a: HTMLAnchorElement, path: string): ClickKind | null {
  const href = a.getAttribute('href') || '';
  if (!href) return null;
  if (href === '/#hire' || href === '#hire') return 'hire-nav';
  if (href === HIRE_HREF) return 'hire';
  if (href === LOCAL_HREF && (path.startsWith('/raleigh') || a.closest('#raleigh'))) return 'raleigh';
  if (href === BOOK_HREF || href === LOCAL_HREF) return 'book';
  if (href.startsWith(`mailto:${EMAIL}`)) return 'email';
  if (href.startsWith(LINKEDIN)) return 'linkedin';
  if (href.startsWith(GITHUB)) return 'github';
  return null;
}

/** Anything else on the page can count a click with track('chat') etc. */
export function track(kind: ClickKind) {
  if (typeof window !== 'undefined') send({ t: 'click', k: kind, p: window.location.pathname });
}

export default function Analytics() {
  const pathname = usePathname();

  useEffect(() => {
    let ref = '';
    try {
      const r = document.referrer ? new URL(document.referrer) : null;
      if (r && r.hostname !== window.location.hostname) ref = r.hostname;
    } catch {}
    send({ t: 'pv', p: pathname || window.location.pathname, ...(ref ? { r: ref } : {}) });
  }, [pathname]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a');
      if (!a) return;
      const kind = kindOf(a as HTMLAnchorElement, window.location.pathname);
      if (kind) track(kind);
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  return null;
}
