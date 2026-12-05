import SectionHeading from './SectionHeading.jsx';
import { Drama, Handshake, Trophy, Laugh, ArrowDownRight } from 'lucide-react';

// The four things a visitor should actually walk away believing.
// Each "receipt" links to a primary-source artifact elsewhere on the page.
const takeaways = [
  {
    icon: Drama,
    tag: 'Watch the hand, not the label',
    title: "It's a distraction.",
    body: 'While everyone argues about what to call the thing, nobody is arguing about what the thing is allowed to do. A shiny new word is a great way to fight over vocabulary while the real fights — safety, liability, oversight — happen off camera.',
    receipts: [
      ['#eo-14434', 'EO 14434 (the rename itself)'],
      ['#time-accountability-critique', 'How the rename erases liability'],
    ],
  },
  {
    icon: Handshake,
    tag: 'A shibboleth',
    title: "It's a loyalty test.",
    body: 'You can tell who\u2019s inside by what they call it. A Cabinet secretary interrupted a reporter during a nationwide airline outage to correct her to \u201cSI.\u201d Tech CEOs tripped over each other to comply within weeks. Then the president made it explicit: anyone still saying \u201cartificial intelligence\u201d is \u201cTHE ENEMY.\u201d',
    receipts: [
      ['#mullin-faa-briefing', "Mullin correcting a reporter to 'SI'"],
      ['#huang-nvidia', 'Nvidia racing to comply'],
      ['#trump-enemy-post', "The 'THE ENEMY' edict"],
    ],
  },
  {
    icon: Trophy,
    tag: 'The whole point',
    title: "It's a land-grab.",
    body: 'Whoever names the thing owns the story of the thing. \u201cInaugurating the era of Super Intelligence\u201d lets the administration declare victory in the AI arms race by executive fiat — a body explicitly tasked with \u201cwinning the Super Intelligence (SI) race.\u201d No breakthrough required, just a thesaurus and a signing ceremony.',
    receipts: [
      ['#eo-14434', 'The order'],
      ['#trump-signing-remarks', 'The victory lap'],
      ['#super-intelligence-force', "Winning the SI race"],
    ],
  },
  {
    icon: Laugh,
    tag: 'The quiet part',
    title: "And it's just wrong.",
    body: '\u201cSuper intelligence\u201d is already a term of art: a machine that surpasses every human on every task, forever. That does not exist. What exists is autocomplete with a budget. Calling it \u201csuper\u201d doesn\u2019t make it super — it just makes the word meaningless.',
    receipts: [
      ['#military-times-technical-critique', 'Experts: still theoretical'],
      ['#time-accountability-critique', 'Fallible software, fancy name'],
    ],
  },
];

export default function Takeaways() {
  return (
    <section id="point" className="scroll-mt-28 border-b border-line py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          kicker="Section 01 · Read this first"
          title="The point, in four receipts"
          description="Strip away the “inaugurating the era of” press releases and this is what’s actually going on. Three moves, and one embarrassing error. Every claim below has a receipt you can click."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {takeaways.map((t) => {
            const Icon = t.icon;
            return (
              <article
                key={t.title}
                className="flex flex-col rounded-xl border border-line bg-card p-6 transition-colors hover:border-amber/50"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber/10 text-amber">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-amber">
                    {t.tag}
                  </p>
                </div>

                <h3 className="mt-4 font-display text-2xl font-bold leading-tight text-ink">
                  {t.title}
                </h3>

                <p className="mt-3 font-sans text-[15px] leading-relaxed text-ink/80">
                  {t.body}
                </p>

                <div className="mt-auto pt-5">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-ink/40">
                    Receipts
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {t.receipts.map(([href, label]) => (
                      <a
                        key={href}
                        href={href}
                        className="inline-flex items-center gap-1.5 rounded-md border border-line px-2.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-ink/70 transition-colors hover:border-amber hover:text-amber"
                      >
                        <ArrowDownRight size={12} aria-hidden="true" />
                        {label}
                      </a>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
