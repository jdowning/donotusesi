import { artifacts, meta } from '../data/artifacts';
import NewspeakText from './NewspeakText.jsx';
import SectionHeading from './SectionHeading.jsx';
import { FileText } from 'lucide-react';

const eo = artifacts.find((a) => a.id === 'eo-14434');
const fda = artifacts.find((a) => a.id === 'fda-statutory-admission');

export default function DiffViewer() {
  return (
    <section id="diff" className="scroll-mt-28 border-b border-line py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          kicker="Section 03 · The Statutory Diff"
          title="The Statutory Diff Viewer"
          description="The receipts for the rename. The statute still says “artificial intelligence.” The executive branch now demands “super intelligence.” Same machine, different font — and a very deliberate loophole."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {/* LEFT — unchanged statute */}
          <article className="flex flex-col border border-amber/40 bg-card p-6">
            <div className="flex items-center gap-2 text-amber">
              <FileText size={16} aria-hidden="true" />
              <h3 className="font-mono text-xs font-bold uppercase tracking-[0.25em]">
                Statutory Reality — Unchanged
              </h3>
            </div>

            <p className="mt-5 font-mono text-sm font-bold text-amber">
              {meta.statutory_anchor.citation}
            </p>
            <p className="mt-2 font-display text-3xl font-black tracking-tight text-ink">
              {meta.statutory_anchor.term}
            </p>
            <p className="mt-3 font-sans text-sm leading-relaxed text-ink/80">
              {meta.statutory_anchor.definition}
            </p>

            <p className="mt-auto border-t border-line pt-4 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-amber">
              This definition is untouched by EO 14434.
            </p>
          </article>

          {/* RIGHT — executive mandate */}
          <article className="flex flex-col border border-mandate/50 bg-card p-6">
            <div className="flex items-center gap-2 text-mandate">
              <FileText size={16} aria-hidden="true" />
              <h3 className="font-mono text-xs font-bold uppercase tracking-[0.25em]">
                Executive Mandate — EO 14434
              </h3>
            </div>

            <p className="mt-5 font-mono text-sm font-bold text-mandate">
              {meta.statutory_anchor.mandate_reference}
            </p>
            <blockquote className="mt-3 border-l-2 border-mandate pl-3 font-mono text-sm leading-relaxed text-ink/90">
              “<NewspeakText text={eo.quote} />”
            </blockquote>

            <div className="mt-5 rounded border border-line bg-bg p-4">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-mandate">
                FDA Compliance Notice — 15 Nov 2026
              </p>
              <blockquote className="mt-2 font-mono text-sm leading-relaxed text-ink/85">
                “<NewspeakText text={fda.quote} />”
              </blockquote>
              <p className="mt-3 border-l-2 border-amber/50 pl-3 font-mono text-[11px] leading-relaxed text-amber">
                ← The loophole: agencies must still say “artificial intelligence”
                wherever statute requires it.
              </p>
            </div>
          </article>
        </div>

        {/* Memory-hole glitch callout */}
        <div className="mt-6 border border-dashed border-mandate/60 bg-bg p-5">
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-mandate">
            // Memory-hole glitch — SI.mil
          </p>
          <p className="mt-2 font-mono text-sm leading-relaxed text-ink/85">
            The Pentagon launched <span className="font-bold text-mandate">SI.mil</span>{' '}
            on 13 Nov 2026 — yet its footer still hardcoded the old title:
          </p>
          <p className="mt-3 font-mono text-base font-bold text-amber">
            “Chief Digital and Artificial Intelligence Office”
          </p>
          <p className="mt-2 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-ink/50">
            Even the Ministry cannot fully scrub Oldspeak from its own servers.
          </p>
        </div>
      </div>
    </section>
  );
}
