import { ArrowUpRight, Mail, MapPin, Radio } from 'lucide-react';
import { EMAIL, KPIS, LINKEDIN_URL } from '@/data/portfolio';
import { useCountUp } from '@/hooks/usePortfolio';

function KpiCard({ kpi }: { kpi: (typeof KPIS)[number] }) {
  const { ref, display } = useCountUp(kpi.value, 1600, kpi.decimals ?? 0);

  return (
    <div
      className="reveal group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-500/40 hover:shadow-lg hover:shadow-brand-500/5 sm:p-6 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-blue-500/40"

    >
      <p className="font-mono text-3xl font-bold tracking-tight text-navy-900 tabular-nums sm:text-4xl dark:text-white">
        {kpi.prefix}
        <span ref={ref}>{display}</span>
        {kpi.suffix}
      </p>
      <p className="mt-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">{kpi.label}</p>
      <span className="mt-4 block h-1 w-8 rounded-full bg-signal-500/70 transition-all duration-300 group-hover:w-14" />
    </div>
  );
}

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-slate-50 text-navy-950 dark:bg-navy-950 dark:text-white">
      <div className="grid-texture absolute inset-0" aria-hidden="true" />
      <div
        className="absolute -top-40 left-1/2 h-[480px] w-[720px] -translate-x-1/2 rounded-full bg-brand-500/20 blur-[140px]"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-32 right-0 h-[360px] w-[480px] rounded-full bg-signal-500/10 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-6xl items-center px-4 pb-16 pt-32 sm:px-6 sm:pt-36 lg:grid-cols-[minmax(0,1.05fr)_minmax(340px,0.95fr)] lg:pb-20 lg:pt-44">
        <div className="animate-fade-in-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-signal-500/30 bg-signal-500/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-emerald-700 dark:text-emerald-300 sm:text-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-pulse-dot rounded-full bg-signal-400" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-signal-400" />
            </span>
            Available for Operations &amp; Dispatch Leadership • Tiranë / Remote
          </span>

          <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
            Kristian Frroku
          </h1>
          <p className="mt-4 max-w-2xl bg-gradient-to-r from-slate-700 via-slate-900 to-brand-600 bg-clip-text font-display text-xl font-semibold text-transparent dark:from-slate-300 dark:via-slate-100 dark:to-blue-300 sm:text-2xl">
            Logistics Operations, Coordination &amp; Dispatch Professional
          </p>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg">
            I coordinate people, vehicles, and daily workflows — combining dispatch discipline, operational visibility, and reliable systems to deliver accurate, on-time results.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-lg bg-brand-500 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-600"
            >
              Get in Touch
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href="#experience"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm transition-colors hover:border-slate-400 hover:bg-slate-50 dark:border-slate-700 dark:bg-white/5 dark:text-slate-200 dark:hover:border-slate-500 dark:hover:bg-white/10"
            >
              View Experience
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold text-slate-600 transition-colors hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"
            >
              <Mail className="hidden h-4 w-4" />
              LinkedIn
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <p className="mt-5 font-mono text-xs text-slate-500 sm:text-sm">
            Albanian (Native) · English (Fluent)
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs text-slate-500 sm:text-sm">
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 text-brand-500" /> Tiranë, Albania · Remote-friendly
            </span>
            <span className="inline-flex items-center gap-2">
              <Radio className="h-3.5 w-3.5 text-signal-500" /> Live fleet ops · Motive telematics
            </span>
          </div>
        </div>

        <div className="dispatch-panel reveal mt-12 lg:mt-0" aria-label="Operations overview visualization">
          <div className="rounded-2xl border border-slate-200/90 bg-white/90 p-4 shadow-2xl shadow-navy-950/10 backdrop-blur-xl lg:ml-auto lg:max-w-[430px] dark:border-slate-700/80 dark:bg-slate-900/80 dark:shadow-black/20">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4 dark:border-slate-700">
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-slate-400">Operations overview</p>
                <p className="mt-1 font-display text-sm font-bold text-navy-900 dark:text-white">Route optimization</p>
              </div>
              <span className="rounded-full bg-signal-500/10 px-2.5 py-1 font-mono text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                VISUALIZATION
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 py-4">
              <div className="rounded-xl bg-slate-50 px-3 py-3 dark:bg-slate-800/70">
                <p className="font-mono text-xl font-bold text-navy-900 dark:text-white">06</p>
                <p className="mt-1 text-[10px] font-medium text-slate-500 dark:text-slate-400">Routes coordinated</p>
              </div>
              <div className="rounded-xl bg-slate-50 px-3 py-3 dark:bg-slate-800/70">
                <p className="font-mono text-xl font-bold text-navy-900 dark:text-white">15%</p>
                <p className="mt-1 text-[10px] font-medium text-slate-500 dark:text-slate-400">Wait-time reduction</p>
              </div>
              <div className="rounded-xl bg-slate-50 px-3 py-3 dark:bg-slate-800/70">
                <p className="font-mono text-xl font-bold text-emerald-600 dark:text-emerald-300">$40K</p>
                <p className="mt-1 text-[10px] font-medium text-slate-500 dark:text-slate-400">Weekly revenue</p>
              </div>
            </div>

            <div className="relative h-[250px] overflow-hidden rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-navy-950">
              <div className="dispatch-grid absolute inset-0" aria-hidden="true" />
              <div className="absolute inset-x-5 top-5 flex items-center justify-between font-mono text-[9px] font-bold uppercase text-slate-400">
                <span>Route optimization</span>
                <span>TIR · AL</span>
              </div>

              <svg className="absolute inset-0 h-full w-full" viewBox="0 0 390 250" fill="none" aria-hidden="true">
                <path d="M45 190C92 190 91 135 137 135C181 135 183 74 231 74C278 74 284 126 340 126" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeDasharray="5 7" className="text-brand-500/60 dark:text-blue-400/70" />
                <path d="M45 190C92 190 91 135 137 135C181 135 183 74 231 74" stroke="#10B981" strokeWidth="3" strokeLinecap="round" className="dispatch-route" />
                <circle cx="45" cy="190" r="5" fill="#2563EB" />
                <circle cx="137" cy="135" r="5" fill="#10B981" />
                <circle cx="231" cy="74" r="5" fill="#2563EB" />
                <circle cx="340" cy="126" r="5" fill="#94A3B8" />
              </svg>

              <div className="dispatch-truck absolute left-[3%] top-[72%] flex h-7 w-7 items-center justify-center rounded-full bg-brand-500 text-white shadow-lg shadow-brand-500/30">
                <span className="text-[10px] font-bold">TR</span>
              </div>

              <div className="absolute bottom-4 left-4 right-4 rounded-lg border border-slate-200/80 bg-white/95 px-3 py-2 shadow-lg dark:border-slate-700 dark:bg-slate-900/95">
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-mono text-[9px] uppercase text-slate-400">Operations workflow</p>
                    <p className="truncate text-xs font-bold text-navy-900 dark:text-white">Fleet visibility · Route coordination · Dispatch</p>
                  </div>
                  <span className="h-2 w-2 shrink-0 rounded-full bg-signal-500" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div id="impact" className="relative scroll-mt-20 border-t border-slate-200 bg-slate-100/80 dark:border-slate-800/80 dark:bg-navy-900/60">
        <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-6">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-brand-500 dark:text-blue-400">
            01 · Impact
          </p>
        </div>
        <div className="mx-auto grid max-w-6xl gap-4 px-4 pb-10 pt-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
          {KPIS.map((kpi) => (
            <KpiCard key={kpi.label} kpi={kpi} />
          ))}
        </div>
      </div>
      <span className="sr-only">{EMAIL}</span>
    </section>
  );
}
