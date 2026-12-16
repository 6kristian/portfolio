import { useState } from 'react';
import { Building2, ChevronDown, Globe, GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION, ROLES } from '@/data/portfolio';

function Highlight({ text }: { text: string }) {
  const parts = text.split(/\*\*(.+?)\*\*/g);
  return (
    <li className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <strong key={i} className="font-semibold text-navy-900 dark:text-white">
            {part}
          </strong>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </li>
  );
}

function TimelineItem({ role, index }: { role: (typeof ROLES)[number]; index: number }) {
  const [expanded, setExpanded] = useState(index === 0);

  return (
    <li className="reveal relative pl-10 sm:pl-14">
      {/* node */}
      <span
        className={`absolute left-0 top-1 flex h-6 w-6 items-center justify-center rounded-full border-2 ${
          role.current
            ? 'border-signal-500 bg-signal-500/15'
            : 'border-brand-500/60 bg-white dark:bg-slate-950'
        }`}
      >
        <span
          className={`h-2 w-2 rounded-full ${
            role.current ? 'animate-pulse-dot bg-signal-500' : 'bg-brand-500'
          }`}
        />
      </span>

      <div
        className={`rounded-2xl border p-5 transition-all duration-300 sm:p-6 ${
          role.current
            ? 'border-signal-500/30 bg-white shadow-md shadow-signal-500/5 dark:bg-slate-900/70'
            : 'border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900/60'
        }`}
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-lg font-bold text-navy-900 dark:text-white">
              {role.title}
            </h3>
            <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5 font-medium text-brand-600 dark:text-blue-400">
                <Building2 className="h-3.5 w-3.5" />
                {role.company}
              </span>
              <span className="inline-flex items-center gap-1.5">
                {role.remote ? <Globe className="h-3.5 w-3.5" /> : <MapPin className="h-3.5 w-3.5" />}
                {role.location}
              </span>
            </div>
          </div>
          <span
            className={`rounded-full px-3 py-1 font-mono text-xs font-semibold ${
              role.current
                ? 'bg-signal-500/10 text-emerald-600 ring-1 ring-signal-500/30 dark:text-emerald-300'
                : 'bg-slate-100 text-slate-600 ring-1 ring-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700'
            }`}
          >
            {role.period}
          </span>
        </div>

        <ul
          className={`grid gap-2.5 pt-4 transition-all duration-300 ${
            expanded ? '' : 'hidden'
          }`}
        >
          {role.highlights.map((h, i) => (
            <Highlight key={i} text={h} />
          ))}
        </ul>

        <button
          onClick={() => setExpanded((e) => !e)}
          className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-500 transition-colors hover:text-brand-600 dark:text-blue-400 dark:hover:text-blue-300"
          aria-expanded={expanded}
        >
          {expanded ? 'Hide highlights' : 'Show highlights'}
          <ChevronDown
            className={`h-3.5 w-3.5 transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`}
          />
        </button>
      </div>
    </li>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="bg-slate-100/70 py-20 dark:bg-slate-900/40 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="reveal mb-12 max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-brand-500 dark:text-blue-400">
            03 · Experience
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl dark:text-white">
            Professional Experience
          </h2>
          <p className="mt-3 text-slate-500 dark:text-slate-400">
            Four years across dispatch floors, moving operations, coordination, and commercial logistics — each
            role with measurable outcomes.
          </p>
        </div>

        <div className="relative">
          <span
            className="absolute left-3 top-2 h-[calc(100%-1rem)] w-px bg-gradient-to-b from-brand-500 via-slate-300 to-transparent dark:via-slate-700"
            aria-hidden="true"
          />
          <ol className="space-y-6">
            {ROLES.map((role, i) => (
              <TimelineItem key={role.company + role.title} role={role} index={i} />
            ))}
          </ol>
        </div>

        <div
          id="education"
          className="reveal mt-16 scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900/60"
        >
          <div className="flex flex-wrap items-center gap-5">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand-500/10 text-brand-500 dark:bg-blue-500/10 dark:text-blue-400">
              <GraduationCap className="h-7 w-7" />
            </div>
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-slate-400">
                04 · Education
              </p>
              <h3 className="mt-1 font-display text-xl font-bold text-navy-900 dark:text-white">
                {EDUCATION.degree}
              </h3>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{EDUCATION.school}</p>
              <p className="mt-1 font-mono text-xs text-slate-400">{EDUCATION.status}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
