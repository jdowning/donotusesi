import { useState } from 'react';
import { artifacts, CATEGORIES } from '../data/artifacts';
import ArtifactCard from './ArtifactCard.jsx';
import SectionHeading from './SectionHeading.jsx';

export default function EvidenceBoard() {
  const [filter, setFilter] = useState('ALL');

  const filtered =
    filter === 'ALL' ? artifacts : artifacts.filter((a) => a.category === filter);

  return (
    <section id="evidence" className="scroll-mt-28 border-b border-line py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          kicker="Section 04 · The Shibboleth Evidence Board"
          title="Primary-Source Artifact Archive"
          description={`${artifacts.length} primary-source receipts. Filter by who enforced the rebrand, who complied, and who kept saying “artificial” anyway. Every card carries its own linkable citation anchor.`}
        />

        <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter artifacts">
          {CATEGORIES.map((c) => {
            const active = filter === c.id;
            return (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(c.id)}
                className={`border px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider transition-colors ${
                  active
                    ? 'border-mandate bg-mandate text-ink'
                    : 'border-line text-ink/60 hover:border-mandate/50 hover:text-ink'
                }`}
              >
                {c.label}
              </button>
            );
          })}
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((a) => (
            <ArtifactCard key={a.id} artifact={a} />
          ))}
        </div>
      </div>
    </section>
  );
}
