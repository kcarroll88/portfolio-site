'use client';

import { useEffect, useState } from 'react';
import { NAV_LINKS } from '@/lib/site';
import ThemeToggle from './ThemeToggle';

export default function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');

  // Scroll-spy: underline the nav link for the section in view (home page only).
  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.href.split('#')[1]).filter(Boolean) as string[];
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    // On small screens the home page scrolls inside #scroll-root, elsewhere the window scrolls.
    const root = document.getElementById('scroll-root');
    const top = () =>
      root && root.scrollHeight > root.clientHeight ? root.scrollTop : window.scrollY;
    const onScroll = () => setScrolled(top() > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    root?.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      root?.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        paddingTop: 'env(safe-area-inset-top, 0px)',
        background: scrolled || mobileOpen ? 'var(--nav-bg)' : 'transparent',
        backdropFilter: scrolled || mobileOpen ? 'blur(16px) saturate(140%)' : 'none',
        WebkitBackdropFilter: scrolled || mobileOpen ? 'blur(16px) saturate(140%)' : 'none',
        borderBottom: `1px solid ${scrolled || mobileOpen ? 'var(--glass-border-subtle)' : 'transparent'}`,
      }}
    >
      <nav
        className="max-w-7xl mx-auto px-6 lg:px-12 h-16 flex items-center justify-between gap-6"
        aria-label="Primary navigation"
      >
        <a href="/" className="flex items-center gap-3 group" aria-label="Keenan Carroll, home">
          <span
            className="w-9 h-9 rounded-lg flex items-center justify-center text-sm font-bold tracking-wider transition-colors duration-300"
            style={{
              fontFamily: 'var(--font-space-grotesk)',
              color: 'var(--navy-900)',
              background: 'linear-gradient(135deg, var(--gold-light), var(--gold))',
            }}
          >
            KC
          </span>
          <span className="hidden sm:flex flex-col leading-tight">
            <span
              className="text-sm font-semibold"
              style={{ fontFamily: 'var(--font-space-grotesk)', color: 'var(--cream)' }}
            >
              Keenan Carroll
            </span>
            <span
              className="text-[0.65rem] tracking-[0.18em] uppercase"
              style={{ fontFamily: 'var(--font-jetbrains-mono)', color: 'var(--cream-dim)' }}
            >
              AI Engineer &amp; Contractor
            </span>
          </span>
        </a>

        <div className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className={`nav-link text-sm ${active && href.endsWith(`#${active}`) ? 'active' : ''}`}
              style={{ fontFamily: 'var(--font-body)' }}
            >
              {label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <a href="/#contact" className="btn-solid hidden sm:inline-flex">
            Get in touch
          </a>
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden flex flex-col gap-1.5 p-2"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="block w-5 h-px transition-all duration-300"
                style={{
                  backgroundColor: 'var(--cream)',
                  transform:
                    mobileOpen && i === 0
                      ? 'rotate(45deg) translateY(6px)'
                      : mobileOpen && i === 2
                      ? 'rotate(-45deg) translateY(-6px)'
                      : mobileOpen && i === 1
                      ? 'scaleX(0)'
                      : 'none',
                }}
              />
            ))}
          </button>
        </div>
      </nav>

      {/* Always rendered (hidden when closed) so its links are in the server HTML. */}
      <div
        className="lg:hidden overflow-hidden px-6 transition-all duration-300"
        style={{
          maxHeight: mobileOpen ? '28rem' : 0,
          opacity: mobileOpen ? 1 : 0,
          visibility: mobileOpen ? 'visible' : 'hidden',
        }}
      >
        <div className="pb-6 pt-2">
          {NAV_LINKS.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              onClick={() => setMobileOpen(false)}
              className="block py-3 text-base border-b"
              style={{
                fontFamily: 'var(--font-body)',
                color: 'var(--cream-muted)',
                borderColor: 'var(--glass-border-subtle)',
              }}
            >
              {label}
            </a>
          ))}
          <a href="/#contact" onClick={() => setMobileOpen(false)} className="btn-solid mt-5 w-full justify-center inline-flex">
            Get in touch
          </a>
        </div>
      </div>
    </header>
  );
}
