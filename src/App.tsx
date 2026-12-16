import { useCallback, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Competencies from '@/components/Competencies';
import Experience from '@/components/Experience';
import Contact, { Toast } from '@/components/Contact';
import Certifications from '@/components/Certifications';
import { useRevealOnScroll, useTheme } from '@/hooks/usePortfolio';

function Footer() {
  return (
    <footer className="border-t border-slate-200 py-8 dark:border-slate-800">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-sm text-slate-500 sm:flex-row sm:px-6 dark:text-slate-400">
        <p>© 2026 Kristian Frroku. All rights reserved.</p>
        <div className="flex items-center gap-4 font-mono text-xs">
          <a href="./privacy.html" className="transition-colors hover:text-slate-900 dark:hover:text-white">Privacy</a>
          <a href="./terms.html" className="transition-colors hover:text-slate-900 dark:hover:text-white">Terms</a>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const { dark, toggle } = useTheme();
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  useRevealOnScroll();

  const showToast = useCallback((message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    window.setTimeout(() => setToast(null), 4000);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 font-body text-slate-800 transition-colors duration-300 dark:bg-navy-950 dark:text-slate-300">
      <Navbar dark={dark} onToggleTheme={toggle} />
      <main>
        <Hero />
        <Competencies />
        <Experience />
        <Certifications />
        <Contact onToast={showToast} />
      </main>
      <Footer />

      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
        className="no-print fixed bottom-6 right-6 z-40 hidden h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 shadow-md transition-all hover:-translate-y-0.5 hover:text-brand-500 sm:flex dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400 dark:hover:text-blue-400"
      >
        <ArrowUp className="h-4 w-4" />
      </button>

      {toast && (
        <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />
      )}
    </div>
  );
}
