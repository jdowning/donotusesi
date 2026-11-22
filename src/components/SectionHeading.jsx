export default function SectionHeading({ kicker, title, description }) {
  return (
    <div className="mb-9 border-l-4 border-mandate pl-4 sm:pl-5">
      <p className="font-mono text-[11px] font-bold uppercase tracking-[0.28em] text-mandate">
        {kicker}
      </p>
      <h2 className="mt-2.5 font-display text-3xl font-black leading-[1.05] tracking-tight text-ink sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 max-w-3xl font-sans text-base leading-relaxed text-ink/70">
          {description}
        </p>
      )}
    </div>
  );
}
