import { useState } from 'react';
import { Award, CheckCircle2, ChevronDown } from 'lucide-react';
import { CERTIFICATIONS } from '@/data/portfolio';

const INITIAL_VISIBLE = 8;

export default function Certifications() {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? CERTIFICATIONS : CERTIFICATIONS.slice(0, INITIAL_VISIBLE);

  return (
    <section id="credentials" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6 sm:py-24">
      <div className="reveal mb-10 max-w-2xl">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-brand-500 dark:text-blue-400">
          05 · Credentials
        </p>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl dark:text-white">
          Certifications &amp; Professional Development
        </h2>
        <p className="mt-3 text-slate-500 dark:text-slate-400">
          Continued learning across project management, logistics support, systems, networking,
          cybersecurity, and data.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((cert, index) => (
          <article
            key={`${cert.provider}-${cert.name}`}
            className={`reveal group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-500/40 hover:shadow-lg hover:shadow-brand-500/5 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-blue-500/40 ${
              expanded ? 'is-visible' : ''
            }`}
            style={{ transitionDelay: `${(index % 6) * 50}ms` }}
          >
            <div className="flex items-start justify-between gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-500/10 text-brand-500 dark:bg-blue-500/10 dark:text-blue-400">
                <Award className="h-5 w-5" />
              </span>
              <CheckCircle2 className="h-4 w-4 shrink-0 text-signal-500" aria-label="Completed credential" />
            </div>
            <h3 className="mt-4 font-display text-base font-bold leading-snug text-navy-900 dark:text-white">
              {cert.name}
            </h3>
            <div className="mt-3 flex items-end justify-between gap-3 text-xs">
              <span className="font-medium text-brand-600 dark:text-blue-400">{cert.provider}</span>
              <span className="text-right font-mono text-slate-400">{cert.issued}</span>
            </div>
            {cert.credentialId && (
              <p className="mt-3 border-t border-slate-100 pt-3 font-mono text-[11px] text-slate-400 dark:border-slate-800">
                Credential ID · {cert.credentialId}
              </p>
            )}
          </article>
        ))}
      </div>

      <button
        onClick={() => setExpanded((value) => !value)}
        className="mx-auto mt-8 flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:border-brand-500 hover:text-brand-500 dark:border-slate-700 dark:text-slate-300 dark:hover:border-blue-400 dark:hover:text-blue-400"
        aria-expanded={expanded}
      >
        {expanded ? 'Show fewer credentials' : `Show all ${CERTIFICATIONS.length} credentials`}
        <ChevronDown className={`h-4 w-4 transition-transform ${expanded ? 'rotate-180' : ''}`} />
      </button>
    </section>
  );
}
