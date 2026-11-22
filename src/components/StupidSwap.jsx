import SectionHeading from './SectionHeading.jsx';
import { ArrowRight, Receipt, Sparkles } from 'lucide-react';

export default function StupidSwap() {
  return (
    <section id="stupid-swap" className="scroll-mt-28 border-b border-line py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          kicker="Section 02 · The dumbest rename since 'freedom fries'"
          title="The Stupid Swap"
          description="Here's the part that makes the whole thing funny — and a little infuriating. We had a perfectly good word, and we swapped it for a worse one."
        />

        <div className="narrator max-w-3xl">
          <strong>“Artificial intelligence” told you exactly what you were getting:</strong>{' '}
          a machine, pretending to think. It was honest. It was accurate. It was doing
          fine. Then someone decided “artificial” sounded weak, and swapped it for
          “super” — the one word this technology is, on the evidence, absolutely not.
        </div>

        {/* Before / after */}
        <div className="mt-8 grid gap-5 lg:grid-cols-[1fr_auto_1fr] lg:items-stretch">
          <article className="flex flex-col rounded-xl border border-amber/40 bg-card p-6">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.25em] text-amber">
              Before · Oldspeak
            </p>
            <h3 className="mt-3 font-display text-3xl font-black leading-none text-ink">
              Artificial Intelligence
            </h3>
            <p className="mt-4 font-sans text-sm leading-relaxed text-ink/75">
              A machine-based system that makes predictions and decisions. The word
              “artificial” was doing the honest work: <em>this is a machine, not a mind.</em>
            </p>
            <ul className="mt-5 space-y-2 font-mono text-xs text-ink/60">
              <li>✓ Accurate</li>
              <li>✓ Universally understood</li>
              <li>✓ Slightly unflattering (on purpose)</li>
            </ul>
          </article>

          <div className="flex items-center justify-center text-mandate lg:px-1">
            <ArrowRight size={28} className="rotate-90 lg:rotate-0" aria-hidden="true" />
          </div>

          <article className="flex flex-col rounded-xl border border-mandate/50 bg-card p-6">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.25em] text-mandate">
              After · Newspeak
            </p>
            <h3 className="mt-3 font-display text-3xl font-black leading-none text-mandate">
              Super Intelligence
            </h3>
            <p className="mt-4 font-sans text-sm leading-relaxed text-ink/75">
              The exact same machine-based system. Now with 100% more “super” and 0%
              more super.
            </p>
            <ul className="mt-5 space-y-2 font-mono text-xs text-ink/60">
              <li>✗ Not super</li>
              <li>✗ Not more intelligent</li>
              <li>✓ Very flattering (that was the point)</li>
            </ul>
          </article>
        </div>

        {/* Renaming receipt */}
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="rounded-xl border border-dashed border-line bg-card-2 p-6">
            <div className="flex items-center gap-2 text-amber">
              <Receipt size={18} aria-hidden="true" />
              <p className="font-mono text-xs font-bold uppercase tracking-[0.25em]">
                Renaming receipt · EO 14434
              </p>
            </div>

            <div className="mt-4">
              <div className="receipt-row">
                <span>software</span>
                <span className="text-ink/50">no change</span>
              </div>
              <div className="receipt-row">
                <span>statute (15 U.S.C. § 9401)</span>
                <span className="text-ink/50">no change</span>
              </div>
              <div className="receipt-row">
                <span>capability</span>
                <span className="text-ink/50">no change</span>
              </div>
              <div className="receipt-row">
                <span>honesty</span>
                <span className="text-mandate">↓ reduced</span>
              </div>
              <div className="receipt-row">
                <span>liability</span>
                <span className="text-mandate">↓ reduced*</span>
              </div>
              <div className="receipt-row">
                <span>“super”</span>
                <span className="text-amber">∞ added, free of charge</span>
              </div>
            </div>

            <p className="mt-4 border-t border-line pt-3 font-mono text-[11px] leading-relaxed text-ink/45">
              * Ask a lawyer. This line is the whole reason the rebrand exists.
            </p>
          </div>

          {/* The "not super" explainer */}
          <div className="flex flex-col gap-5">
            <blockquote className="rounded-xl border-l-4 border-mandate bg-card p-5">
              <p className="font-mono text-sm leading-relaxed text-ink/90">
                “Super intelligence is a recognized concept in AI research…
                <strong className="text-mandate"> it remains a theoretical possibility
                rather than an existing capability.</strong>”
              </p>
              <cite className="mt-3 block font-mono text-[11px] font-bold uppercase tracking-[0.15em] not-italic text-ink/50">
                — Defense & computer-science researchers, Military Times, 18 Nov 2026
              </cite>
            </blockquote>

            <div className="narrator">
              In the field, “superintelligence” means a machine that outperforms every
              human on every cognitive task. It does not exist. What exists is autocomplete
              with a budget. <strong>Renaming it doesn’t change the engineering — it
              changes the vibes.</strong> And the one word they removed,
              “artificial,” was the only word in the phrase that was actually telling
              the truth.
            </div>
          </div>
        </div>

        <p className="mt-8 flex items-center justify-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.25em] text-ink/40">
          <Sparkles size={14} aria-hidden="true" />
          Not one line of code was harmed in the making of this rebrand
        </p>
      </div>
    </section>
  );
}
