export default function SectionHeading({ kicker, title, description }) {
  return (
    <div className="mb-8 border-l-2 border-mandate pl-4">
      <p className="font-mono text-[11px] font-bold uppercase tracking-[0.3em] text-mandate">
        {kicker}
      </p>
      <h2 className="mt-2 font-sans text-2xl font-black uppercase leading-tight tracking-tight text-ink sm:text-3xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 max-w-3xl font-mono text-sm leading-relaxed text-ink/70">
          {description}
        </p>
      )}
    </div>
  );
}
