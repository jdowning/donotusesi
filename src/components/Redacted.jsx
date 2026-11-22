import { useState } from 'react';
import { EyeOff } from 'lucide-react';

/**
 * A blurred, black-bar [REDACTED] span that reveals the underlying analysis on
 * hover (desktop) or click/tap (persistent toggle, works on touch).
 */
export default function Redacted({ children, className = '', label = 'REDACTED' }) {
  const [revealed, setRevealed] = useState(false);

  return (
    <span
      className={`redacted ${revealed ? 'redacted--revealed' : ''} ${className}`}
      onClick={() => setRevealed((v) => !v)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setRevealed((v) => !v);
        }
      }}
      role="button"
      tabIndex={0}
      aria-expanded={revealed}
      title={revealed ? 'Click to re-redact' : 'Hover or click to declassify'}
    >
      <span className="redacted__content">{children}</span>
      <span className="redacted__cover" aria-hidden="true">
        <EyeOff size={12} />
        {label}
      </span>
    </span>
  );
}
