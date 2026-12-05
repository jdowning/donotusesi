import { useNewspeak } from '../context/NewspeakContext';
import { ShieldAlert } from 'lucide-react';

export default function Header() {
  const { mode, toggle } = useNewspeak();
  const isSI = mode === 'SI';

  return (
    <header className="sticky top-0 z-50">
      {/* Classified strip */}
      <div className="border-b border-mandate/40 bg-mandate/10 px-4 py-1 text-center font-mono text-[10px] font-bold uppercase tracking-[0.35em] text-mandate">
        Unauthorized counter-archive · Fully cited · The Ministry would prefer you didn't read this
      </div>

      <div className="border-b border-line bg-bg/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <a href="#top" className="flex items-center gap-2">
            <ShieldAlert className="h-5 w-5 text-mandate" aria-hidden="true" />
            <span className="font-mono text-base font-bold tracking-[0.18em] text-ink sm:text-lg">
              DONOTUSE<span className="text-mandate">.SI</span>
            </span>
          </a>

          {/* Newspeak Override toggle */}
          <div
            className="flex overflow-hidden rounded border border-mandate/50 bg-card font-mono text-[11px] font-bold tracking-wider"
            role="group"
            aria-label="Newspeak Override"
          >
            <button
              type="button"
              onClick={toggle}
              aria-pressed={!isSI}
              className={`px-2.5 py-2 transition-colors sm:px-3 ${
                !isSI ? 'bg-amber text-bg' : 'text-ink/55 hover:text-ink'
              }`}
            >
              <span className="hidden md:inline">STATUTORY REALITY (AI)</span>
              <span className="md:hidden">AI</span>
            </button>
            <button
              type="button"
              onClick={toggle}
              aria-pressed={isSI}
              className={`px-2.5 py-2 transition-colors sm:px-3 ${
                isSI ? 'bg-mandate text-ink' : 'text-ink/55 hover:text-ink'
              }`}
            >
              <span className="hidden md:inline">EXECUTIVE MANDATE (SI)</span>
              <span className="md:hidden">SI</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
