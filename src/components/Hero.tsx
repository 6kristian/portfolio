import { ArrowUpRight, Mail, MapPin, Radio } from 'lucide-react';
import { EMAIL, KPIS, LINKEDIN_URL } from '@/data/portfolio';
import { useCountUp } from '@/hooks/usePortfolio';

function KpiCard({ kpi, index }: { kpi: (typeof KPIS)[number]; index: number }) {
  const { ref, display } = useCountUp(kpi.value, 1600, kpi.decimals ?? 0);

  return (
    <div
      className="reveal group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-500/40 hover:shadow-lg hover:shadow-brand-500/5 sm:p-6 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-blue-500/40"
      style={{ transitionDelay: `${index * 60}ms` }}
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
    <section id="home" className="relative overflow-hidden bg-navy-950 text-white">
      <div className="grid-texture absolute inset-0" aria-hidden="true" />
      <div
        className="absolute -top-40 left-1/2 h-[480px] w-[720px] -translate-x-1/2 rounded-full bg-brand-500/20 blur-[140px]"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-32 right-0 h-[360px] w-[480px] rounded-full bg-signal-500/10 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-32 sm:px-6 sm:pt-36 lg:pb-20 lg:pt-44">
        <div className="animate-fade-in-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-signal-500/30 bg-signal-500/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-emerald-300 sm:text-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-pulse-dot rounded-full bg-signal-400" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-signal-400" />
            </span>
            Available for Operations &amp; Dispatch Leadership • Tiranë / Remote
          </span>

          <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
            Kristian Frroku
          </h1>
          <p className="mt-4 max-w-2xl bg-gradient-to-r from-slate-300 via-slate-100 to-blue-300 bg-clip-text font-display text-xl font-semibold text-transparent sm:text-2xl">
            Logistics Operations, Coordination &amp; Dispatch Professional
          </p>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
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
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-200 transition-colors hover:border-slate-500 hover:bg-white/10"
            >
              View Experience
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold text-slate-300 transition-colors hover:text-white"
            >
              <Mail className="hidden h-4 w-4" />
              LinkedIn
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs text-slate-500 sm:text-sm">
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 text-brand-500" /> Tiranë, Albania · Remote-friendly
            </span>
            <span className="inline-flex items-center gap-2">
              <Radio className="h-3.5 w-3.5 text-signal-500" /> Live fleet ops · Motive telematics
            </span>
          </div>
        </div>
      </div>

      <div id="impact" className="relative scroll-mt-20 border-t border-slate-800/80 bg-navy-900/60">
        <div className="mx-auto grid max-w-6xl gap-4 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
          {KPIS.map((kpi, i) => (
            <KpiCard key={kpi.label} kpi={kpi} index={i} />
          ))}
        </div>
      </div>
      <span className="sr-only">{EMAIL}</span>
    </section>
  );
}
