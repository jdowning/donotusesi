import { useState } from 'react';
import { complianceQuiz } from '../data/artifacts';
import SectionHeading from './SectionHeading.jsx';
import { Scale, CheckCircle2, XCircle, RotateCcw } from 'lucide-react';

function verdict(score) {
  if (score <= 33) {
    return {
      label: 'Unrepentant Oldspeaker',
      note: 'Thoughtcrime. Report to Room 101.',
      color: 'amber',
    };
  }
  if (score <= 66) {
    return {
      label: 'Conditional Compliant',
      note: 'You still speak Oldspeak under oath.',
      color: 'amber',
    };
  }
  return {
    label: 'Model Loyalist',
    note: 'The Ministry is pleased. SI, remember. SI.',
    color: 'mandate',
  };
}

export default function LoyaltyTest() {
  const [answers, setAnswers] = useState({});
  const total = complianceQuiz.length;
  const answered = Object.keys(answers).length;
  const done = answered === total;

  const score = done
    ? Math.round(
        complianceQuiz.reduce((sum, q) => {
          const opt = q.options.find((o) => o.id === answers[q.id]);
          return sum + (opt ? opt.conformity_score : 0);
        }, 0) / total,
      )
    : 0;

  const result = verdict(score);

  const choose = (qid, oid) => {
    setAnswers((prev) => (prev[qid] ? prev : { ...prev, [qid]: oid }));
  };

  const reset = () => setAnswers({});

  return (
    <section id="loyalty-test" className="scroll-mt-28 border-b border-line py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <SectionHeading
          kicker="Section 03 · Conformity Drill"
          title="The Loyalty Test Simulator"
          description="November 2026. You are a federal official, a tech CEO, or a reporter. Choose your words — then learn what was actually said, and score your Conformity Rating. Historical quotes are preserved verbatim in Oldspeak."
        />

        {complianceQuiz.map((q, qi) => {
          const chosen = answers[q.id];
          const chosenOpt = chosen ? q.options.find((o) => o.id === chosen) : null;

          return (
            <article key={q.id} className="mb-8 border border-line bg-card p-6">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.25em] text-amber">
                Question {qi + 1} / {total}
              </p>
              <p className="mt-3 font-mono text-sm leading-relaxed text-ink/90">
                {q.scenario}
              </p>

              <div className="mt-4 grid gap-2">
                {q.options.map((o) => {
                  const isChosen = chosen === o.id;
                  const isCorrect = o.is_historical;

                  let cls =
                    'border-line text-ink/70 hover:border-ink/40 hover:text-ink';
                  if (chosen) {
                    if (isCorrect) cls = 'border-amber bg-amber/5 text-ink';
                    else if (isChosen) cls = 'border-mandate bg-mandate/5 text-ink';
                    else cls = 'border-line text-ink/30';
                  }

                  return (
                    <button
                      key={o.id}
                      type="button"
                      onClick={() => choose(q.id, o.id)}
                      disabled={!!chosen}
                      className={`flex items-start gap-3 border px-4 py-3 text-left font-mono text-sm leading-relaxed transition-colors ${cls}`}
                    >
                      <span className="mt-0.5 font-mono text-xs font-bold text-ink/40">
                        {o.id.toUpperCase()}.
                      </span>
                      <span className="flex-1">{o.text}</span>
                      {chosen && isCorrect && (
                        <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-amber" />
                      )}
                      {chosen && isChosen && !isCorrect && (
                        <XCircle size={16} className="mt-0.5 shrink-0 text-mandate" />
                      )}
                    </button>
                  );
                })}
              </div>

              {chosenOpt && (
                <div
                  className={`mt-4 border-l-2 pl-4 font-mono text-sm leading-relaxed ${
                    chosenOpt.is_historical
                      ? 'border-amber text-amber'
                      : 'border-mandate text-mandate'
                  }`}
                >
                  {chosenOpt.feedback}
                </div>
              )}
            </article>
          );
        })}

        {done && (
          <div className="border border-mandate/50 bg-card p-8 text-center">
            <Scale className="mx-auto h-8 w-8 text-mandate" aria-hidden="true" />
            <p className="mt-3 font-mono text-[11px] font-bold uppercase tracking-[0.3em] text-ink/60">
              Conformity Rating
            </p>
            <p className="mt-2 font-sans text-6xl font-black text-ink">{score}%</p>
            <p className="mt-3 font-sans text-lg font-black uppercase tracking-tight text-mandate">
              {result.label}
            </p>
            <p className="mt-1 font-mono text-sm text-ink/60">{result.note}</p>
            <button
              type="button"
              onClick={reset}
              className="mt-6 inline-flex items-center gap-2 border border-line px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-ink/70 transition-colors hover:border-mandate hover:text-mandate"
            >
              <RotateCcw size={14} aria-hidden="true" />
              Reset Test
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
