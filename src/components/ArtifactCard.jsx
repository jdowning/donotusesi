import { useState } from 'react';
import { meta } from '../data/artifacts';
import NewspeakText from './NewspeakText.jsx';
import Redacted from './Redacted.jsx';
import { ExternalLink, Archive, FileText, Link2, Check } from 'lucide-react';

export default function ArtifactCard({ artifact }) {
  const isSI = artifact.stance !== 'OLDSPEAK_AI';
  const [copied, setCopied] = useState(false);

  // Canonical deep link, e.g. https://donotuse.si/#mullin-faa-briefing
  const shareUrl = `https://${meta.domain}/#${artifact.id}`;

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
    } catch {
      // Fallback for non-secure contexts / older browsers.
      const ta = document.createElement('textarea');
      ta.value = shareUrl;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <article
      id={artifact.id}
      className="flex scroll-mt-28 flex-col border border-line bg-card p-5 transition-colors hover:border-mandate/50"
    >
      {/* Legacy spec anchor alias: #artifact-01, #artifact-02, … */}
      <span id={artifact.anchor} className="block h-0 scroll-mt-28" aria-hidden="true" />

      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <a
            href={`#${artifact.id}`}
            className="font-mono text-[11px] font-bold tracking-[0.25em] text-amber hover:text-ink"
            title={`${artifact.code} · #${artifact.id}`}
          >
            {artifact.code}
          </a>
          <p className="mt-1.5 font-mono text-xs text-ink/60">
            {artifact.date} · {artifact.actor}
          </p>
          <p className="font-mono text-[11px] uppercase tracking-wider text-ink/40">
            {artifact.role}
          </p>
        </div>

        <span className={`stamp ${isSI ? 'stamp--si' : 'stamp--ai'}`}>
          {artifact.stamp_label}
        </span>
      </div>

      <h3 className="mt-4 font-sans text-lg font-black uppercase leading-tight tracking-tight text-ink">
        {artifact.headline}
      </h3>

      <blockquote className="mt-3 border-l-2 border-mandate/60 pl-3 font-mono text-sm leading-relaxed text-ink/90">
        “<NewspeakText text={artifact.quote} />”
      </blockquote>

      <div className="mt-4">
        <p className="font-mono text-[10px] font-bold uppercase tracking-[0.3em] text-mandate">
          // Analyst note — declassify on hover
        </p>
        <div className="mt-1.5 font-mono text-sm leading-relaxed text-ink/85">
          <Redacted>
            <NewspeakText text={artifact.analyst_note} />
          </Redacted>
        </div>
      </div>

      <footer className="mt-auto flex flex-wrap gap-2 pt-5">
        <button
          type="button"
          onClick={copyLink}
          className="cite-link"
          title={`Copy ${shareUrl}`}
        >
          {copied ? <Check size={12} aria-hidden="true" /> : <Link2 size={12} aria-hidden="true" />}
          {copied ? 'Link Copied' : 'Copy Link'}
        </button>
        <a
          href={artifact.primary_url}
          target="_blank"
          rel="noopener noreferrer"
          className="cite-link"
        >
          <ExternalLink size={12} aria-hidden="true" />
          Primary Source
        </a>
        <a
          href={artifact.archive_url}
          target="_blank"
          rel="noopener noreferrer"
          className="cite-link"
        >
          <Archive size={12} aria-hidden="true" />
          Wayback Archive
        </a>
        {artifact.local_snapshot && (
          <a href={artifact.local_snapshot} className="cite-link">
            <FileText size={12} aria-hidden="true" />
            Evidence File
          </a>
        )}
      </footer>
    </article>
  );
}
