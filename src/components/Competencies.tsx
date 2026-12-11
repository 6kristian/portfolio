import { Truck, Server, Workflow } from 'lucide-react';
import { COMPETENCIES } from '@/data/portfolio';

const ICONS: Record<string, typeof Truck> = {
  truck: Truck,
  server: Server,
  workflow: Workflow,
};

export default function Competencies() {
  return (
    <section id="capabilities" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
      <div className="reveal mb-10 max-w-2xl">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-brand-500 dark:text-blue-400">
          02 · Capabilities
        </p>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl dark:text-white">
          Core Competencies
        </h2>
        <p className="mt-3 text-slate-500 dark:text-slate-400">
          Three pillars that span the floor and the back office — where dispatch decisions meet
          automation.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {COMPETENCIES.map((c, i) => {
          const Icon = ICONS[c.icon] ?? Workflow;
          return (
            <article
              key={c.title}
              className="reveal group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-brand-500/5 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-blue-500/30"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-500/10 text-brand-500 transition-colors duration-300 group-hover:bg-brand-500 group-hover:text-white dark:bg-blue-500/10 dark:text-blue-400 dark:group-hover:bg-blue-500 dark:group-hover:text-white">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="font-display text-lg font-bold text-navy-900 dark:text-white">
                {c.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                {c.description}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {c.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600 transition-colors hover:border-brand-500/40 hover:text-brand-600 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-300 dark:hover:border-blue-500/40 dark:hover:text-blue-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
