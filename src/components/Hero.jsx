import NewspeakText from './NewspeakText.jsx';
import { ScrollText } from 'lucide-react';

const jumps = [
  ['#point', '01 · The Point'],
  ['#stupid-swap', '02 · The Stupid Swap'],
  ['#diff', '03 · Statutory Diff'],
  ['#evidence', '04 · Evidence Board'],
  ['#loyalty-test', '05 · Loyalty Test'],
  ['#timeline', '06 · Precedents'],
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-line">
      <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <p className="font-mono text-[11px] font-bold uppercase tracking-[0.32em] text-mandate">
          // An unauthorized explainer · with jokes and receipts
        </p>

        <h1 className="mt-5 max-w-4xl font-display text-5xl font-black leading-[0.98] tracking-tight text-ink sm:text-7xl">
          The Ministry of <span className="text-mandate">Super Intelligence</span>
        </h1>

        <p className="mt-7 max-w-2xl font-sans text-lg leading-relaxed text-ink/85">
          <NewspeakText text="In September 2026, the federal government decided “artificial intelligence” sounded a little too honest, so it ordered everyone to start saying “super intelligence” instead. Not one line of code changed. Not one word of statute. Just the label — and, not coincidentally, the liability." />
        </p>

        <div className="mt-8 max-w-2xl rounded-xl border border-amber/40 bg-card p-5">
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.3em] text-amber">
            // The short version
          </p>
          <p className="mt-2 font-sans text-base leading-relaxed text-ink/90">
            They didn’t build a smarter machine. They changed the name and called it a
            victory. <em className="text-ink">“Super” does the work “artificial” was too
            honest to do.</em>
          </p>
        </div>

        <nav className="mt-10 flex flex-wrap gap-3" aria-label="Jump to section">
          {jumps.map(([href, label]) => (
            <a
              key={href}
              href={href}
              className="flex items-center gap-2 rounded-lg border border-line bg-card px-4 py-2 font-mono text-xs font-bold uppercase tracking-[0.15em] text-ink/80 transition-colors hover:border-mandate hover:text-mandate"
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
