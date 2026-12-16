// Endless stack ticker under the hero. Pure CSS; the second copy is hidden from screen readers.
const ITEMS = [
  'Claude',
  'Claude Code',
  'OpenAI',
  'AI agents',
  'RAG',
  'Python',
  'TypeScript',
  'Next.js',
  'Rust',
  'Tauri',
  'LangChain',
  'Supabase',
  'Docker',
  'Swift',
  'Kotlin',
  'n8n',
  'Make',
  'Workflow automation',
  'Evals',
  'Load testing',
];

function Row({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="marquee-row" aria-hidden={hidden || undefined}>
      {ITEMS.map((t) => (
        <li key={t} className="marquee-item">
          <span className="marquee-dot" />
          {t}
        </li>
      ))}
    </ul>
  );
}

export default function Marquee() {
  return (
    <div className="marquee" role="region" aria-label="Tools and skills I work with">
      <div className="marquee-track">
        <Row />
        <Row hidden />
      </div>
    </div>
  );
}
