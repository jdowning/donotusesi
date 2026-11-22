import { useNewspeak } from '../context/NewspeakContext';

// Matches the full statutory term or the standalone acronym (word-boundary safe,
// so 'artificial superintelligence' and 'ASI' are left untouched).
const RE = /\b(artificial intelligence|AI)\b/gi;

/**
 * Renders text as-is in "Statutory Reality" mode. In "Executive Mandate" mode,
 * replaces instances of "Artificial Intelligence" with a red "Super Intelligence"
 * badge (and "AI" with "SI"), visually demonstrating forced linguistic conformity.
 */
export default function NewspeakText({ text }) {
  const { mode } = useNewspeak();
  if (mode !== 'SI' || !text) return text ?? null;

  return text.split(RE).map((part, i) => {
    const lower = String(part).toLowerCase();
    if (lower === 'artificial intelligence') {
      return (
        <span
          key={i}
          className="si-badge"
          title="Newspeak substitution — 'Artificial Intelligence' → 'Super Intelligence'"
        >
          Super Intelligence
        </span>
      );
    }
    if (lower === 'ai') {
      return (
        <span
          key={i}
          className="si-badge si-badge--acro"
          title="Newspeak substitution — 'AI' → 'SI'"
        >
          SI
        </span>
      );
    }
    return part;
  });
}
