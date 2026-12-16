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
      <p className={`eyebrow eyebrow-rule mb-5 ${center ? 'justify-center' : ''}`} data-reveal>
        {eyebrow}
      </p>
      <h2
        className="text-3xl sm:text-4xl lg:text-[3.1rem] font-bold tracking-tight leading-[1.12] reveal-title"
        style={{ fontFamily: 'var(--font-space-grotesk)', color: 'var(--cream)' }}
        data-reveal
      >
        {title}
      </h2>
      {intro && (
        <p
          className="mt-6 text-lg leading-relaxed reveal-late"
          style={{ color: 'var(--cream-muted)', fontFamily: 'var(--font-body)' }}
          data-reveal
        >
          {intro}
        </p>
      )}
    </div>
  );
}
