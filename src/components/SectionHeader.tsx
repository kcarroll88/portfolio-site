export default function SectionHeader({
  eyebrow,
  title,
  intro,
  center = false,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  center?: boolean;
}) {
  return (
    <div className={`mb-14 max-w-4xl ${center ? 'mx-auto text-center' : ''}`}>
      <p className="eyebrow mb-4">{eyebrow}</p>
      <h2
        className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.1]"
        style={{ fontFamily: 'var(--font-space-grotesk)', color: 'var(--cream)' }}
      >
        {title}
      </h2>
      {intro && (
        <p
          className="mt-5 text-lg leading-relaxed"
          style={{ color: 'var(--cream-muted)', fontFamily: 'var(--font-body)' }}
        >
          {intro}
        </p>
      )}
    </div>
  );
}
