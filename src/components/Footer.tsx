import { EMAIL, GITHUB, LINKEDIN, NAV_LINKS } from '@/lib/site';

export default function Footer() {
  return (
    <footer className="relative pt-16 pb-24" style={{ borderTop: '1px solid var(--glass-border-subtle)' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <p className="text-lg font-bold mb-2" style={{ fontFamily: 'var(--font-space-grotesk)', color: 'var(--cream)' }}>
            Keenan Carroll
          </p>
          <p className="text-sm leading-relaxed max-w-sm" style={{ color: 'var(--cream-dim)', fontFamily: 'var(--font-body)' }}>
            AI consulting and AI engineering for small businesses. Raleigh, NC, working with teams anywhere.
          </p>
        </div>
        <nav aria-label="Footer">
          <p className="eyebrow mb-4">Site</p>
          <ul className="space-y-2">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="footer-link text-sm">{l.label}</a>
              </li>
            ))}
            <li><a href="/#contact" className="footer-link text-sm">Contact</a></li>
          </ul>
        </nav>
        <div>
          <p className="eyebrow mb-4">Elsewhere</p>
          <ul className="space-y-2">
            <li><a href={`mailto:${EMAIL}`} className="footer-link text-sm">{EMAIL}</a></li>
            <li><a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="footer-link text-sm">LinkedIn</a></li>
            <li><a href={GITHUB} target="_blank" rel="noopener noreferrer" className="footer-link text-sm">GitHub</a></li>
            <li><a href="https://wisp-os.com/" target="_blank" rel="noopener noreferrer" className="footer-link text-sm">WispOS Desktop</a></li>
          </ul>
        </div>
      </div>
      <p
        className="max-w-7xl mx-auto px-6 lg:px-12 mt-12 text-xs"
        style={{ fontFamily: 'var(--font-jetbrains-mono)', color: 'var(--cream-dim)' }}
      >
        © {new Date().getFullYear()} Keenan Carroll · Designed &amp; built by{' '}
        <span style={{ color: 'var(--gold)' }}>Keenan Carroll</span>
      </p>
    </footer>
  );
}
