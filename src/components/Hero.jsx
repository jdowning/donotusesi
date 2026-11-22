import NewspeakText from './NewspeakText.jsx';
import Redacted from './Redacted.jsx';
import { ScrollText } from 'lucide-react';

const jumps = [
  ['#diff', '01 · Statutory Diff'],
  ['#evidence', '02 · Evidence Board'],
  ['#loyalty-test', '03 · Loyalty Test'],
  ['#timeline', '04 · Precedents'],
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-line">
      <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <p className="font-mono text-[11px] font-bold uppercase tracking-[0.35em] text-mandate">
          // Illicit samizdat counter-archive
        </p>

        <h1 className="mt-4 max-w-4xl font-sans text-4xl font-black uppercase leading-[0.95] tracking-tight text-ink sm:text-6xl">
          The Ministry of <span className="text-mandate">Super Intelligence</span>
        </h1>

        <p className="mt-6 max-w-2xl font-mono text-base leading-relaxed text-ink/80">
          <NewspeakText text="In September 2026, Executive Order 14434 ordered the federal government to stop saying 'Artificial Intelligence' and start saying 'Super Intelligence' — without changing a single line of code, or a single word of statute." />
        </p>

        <div className="mt-6 max-w-2xl border border-mandate/40 bg-card p-4">
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.3em] text-mandate">
            // Classified takeaway
          </p>
          <div className="mt-1 font-mono text-sm leading-relaxed text-ink/85">
            <Redacted>
              The label changed. The liability shield changed. The technology did
              not. “Super” does the work “artificial” was too honest to do.
            </Redacted>
          </div>
        </div>

        <nav className="mt-10 flex flex-wrap gap-3" aria-label="Jump to section">
          {jumps.map(([href, label]) => (
            <a
              key={href}
              href={href}
              className="flex items-center gap-2 border border-line bg-card px-4 py-2 font-mono text-xs font-bold uppercase tracking-[0.15em] text-ink/80 transition-colors hover:border-mandate hover:text-mandate"
            >
              <ScrollText size={14} aria-hidden="true" />
              {label}
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}
