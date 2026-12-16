import { useEffect, useState } from 'react';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { NAV_ITEMS } from '@/data/portfolio';
import { useScrollSpy } from '@/hooks/usePortfolio';

const NAV_IDS = NAV_ITEMS.map((i) => i.id);

interface NavbarProps {
  dark: boolean;
  onToggleTheme: () => void;
}

export default function Navbar({ dark, onToggleTheme }: NavbarProps) {
  const active = useScrollSpy(NAV_IDS);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const linkCls = (id: string) =>
    [
      'relative rounded-md px-3 py-2 text-sm font-medium transition-colors duration-200',
      active === id
        ? 'text-brand-500 dark:text-blue-400'
        : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white',
    ].join(' ');

  return (
    <header
      className={`no-print fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass shadow-sm' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a
          href="#home"
          className={`font-display text-sm font-bold tracking-tight transition-colors ${
            scrolled ? 'text-slate-900 dark:text-white' : 'text-navy-950 dark:text-white'
          }`}
        >
          KF <span className="text-slate-400 font-medium">/ Logistics Ops</span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => (
            <a key={item.id} href={`#${item.id}`} className={linkCls(item.id)}>
              {item.label}
              {active === item.id && (
                <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-brand-500 dark:bg-blue-400" />
              )}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onToggleTheme}
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-pressed={dark}
            className={`rounded-lg p-2 transition-colors ${
              scrolled
                ? 'text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white'
                : 'text-slate-600 hover:bg-slate-900/5 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white'
            }`}
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <a
            href="./Kristian_Frroku_Logistics_CV_2026.pdf"
            download="Kristian_Frroku_Logistics_CV_2026.pdf"
            aria-label="Download Kristian Frroku logistics CV"
            className={`hidden items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors sm:flex ${
              scrolled
                ? 'bg-brand-500 text-white hover:bg-brand-600'
                : 'border border-slate-300 bg-white text-navy-950 shadow-sm hover:bg-slate-50 dark:border-white/20 dark:bg-white/10 dark:text-white dark:ring-1 dark:ring-white/20 dark:hover:bg-white/20'
            }`}
          >
            <Download className="h-4 w-4" />
            Download CV
          </a>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            className={`rounded-lg p-2 md:hidden ${
              scrolled ? 'text-slate-700 dark:text-slate-300' : 'text-navy-950 dark:text-white'
            }`}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-navigation" className="glass border-t border-slate-200/60 px-4 pb-4 pt-2 md:hidden dark:border-slate-800/60">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setOpen(false)}
              className={`block rounded-md px-3 py-2.5 text-sm font-medium ${
                active === item.id
                  ? 'bg-brand-500/10 text-brand-500 dark:bg-blue-500/10 dark:text-blue-400'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              {item.label}
            </a>
          ))}
          <a
            href="./Kristian_Frroku_Logistics_CV_2026.pdf"
            download="Kristian_Frroku_Logistics_CV_2026.pdf"
            aria-label="Download Kristian Frroku logistics CV"
            onClick={() => setOpen(false)}
            className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg bg-brand-500 px-3 py-2.5 text-sm font-semibold text-white"
          >
            <Download className="h-4 w-4" /> Download CV
          </a>
        </div>
      )}
    </header>
  );
}
