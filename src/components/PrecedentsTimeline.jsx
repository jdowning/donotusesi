import { historicalPrecedents } from '../data/artifacts';
import NewspeakText from './NewspeakText.jsx';
import SectionHeading from './SectionHeading.jsx';

export default function PrecedentsTimeline() {
  const last = historicalPrecedents.length - 1;

  return (
    <section id="timeline" className="scroll-mt-28 py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <SectionHeading
          kicker="Section 06 · Precedents"
          title="Historical Precedents"
          description="This isn’t the first time a government renamed reality to test loyalty. It’s only the most recent — and, arguably, the most transparent about it."
        />

        <ol className="relative border-l border-line pl-8">
          {historicalPrecedents.map((p, i) => (
            <li key={p.year} className="relative mb-10 last:mb-0">
              <span
                className="absolute -left-10 flex h-4 w-4 items-center justify-center rounded-full border border-mandate bg-bg"
                aria-hidden="true"
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    i === last ? 'bg-mandate' : 'bg-amber'
                  }`}
                />
              </span>

              <p className="font-mono text-xs font-bold tracking-[0.25em] text-amber">
                {p.year}
              </p>
              <h3 className="mt-1 font-sans text-xl font-black uppercase leading-tight tracking-tight text-ink">
                {p.title}
              </h3>
              <p className="mt-1 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-mandate">
                {p.mechanism}
              </p>
              <p className="mt-3 font-mono text-sm leading-relaxed text-ink/80">
                <NewspeakText text={p.summary} />
              </p>
              <p className="mt-2 border-l-2 border-amber/50 pl-3 font-mono text-sm leading-relaxed text-ink/60">
                <NewspeakText text={p.parallel} />
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
