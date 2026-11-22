import { meta } from '../data/artifacts';

export default function Footer() {
  return (
    <footer className="border-t border-line bg-card py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="font-mono text-xl font-bold tracking-[0.2em] text-ink">
          DONOTUSE<span className="text-mandate">.SI</span>
        </p>

        <p className="mt-3 max-w-3xl font-sans text-sm leading-relaxed text-ink/70">
          An unauthorized, fully-cited counter-archive opposing Executive Order 14434
          and the forced renaming of Artificial Intelligence to Super Intelligence.
          If you take one thing from this page: <em>it’s still artificial.</em>
        </p>

        <p className="mt-5 max-w-3xl border-l-2 border-mandate pl-3 font-mono text-[11px] leading-relaxed text-ink/50">
          INDEPENDENT COUNTER-ARCHIVE — An independent, critical documentation of
          Executive Order 14434 and the federal “Super Intelligence” rebrand. Not
          affiliated with any federal agency. All claims cite primary sources and web
          archives; verify before relying.
        </p>

        <p className="mt-5 font-mono text-[11px] font-bold uppercase tracking-[0.25em] text-ink/40">
          Last updated {meta.last_updated} · No rights reserved · Do not use, unless you
          must — and if you must, tell a friend.
        </p>
      </div>
    </footer>
  );
}
