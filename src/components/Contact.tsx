import { useState } from 'react';
import { Check, Copy, Linkedin, Loader2, Mail, MapPin, Phone, Send, X } from 'lucide-react';
import { EMAIL, FORMSPREE_URL, LINKEDIN_URL, PHONE } from '@/data/portfolio';

type FormStatus = 'idle' | 'sending' | 'success' | 'error';

interface ContactFormProps {
  onSuccess: (msg: string) => void;
  onError: (msg: string) => void;
}

function ContactForm({ onSuccess, onError }: ContactFormProps) {
  const [status, setStatus] = useState<FormStatus>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = (data: FormData) => {
    const next: Record<string, string> = {};
    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();

    if (name.length < 2) next.name = 'Please enter your name.';
    if (name.length > 100) next.name = 'Name must be 100 characters or fewer.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) next.email = 'Please enter a valid email address.';
    if (message.length < 10) next.message = 'Message should be at least 10 characters.';
    if (message.length > 5000) next.message = 'Message must be 5,000 characters or fewer.';
    return next;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'sending') return;

    const form = e.currentTarget;
    const data = new FormData(form);
    const validation = validate(data);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    setStatus('sending');
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 15000);
    try {
      if (String(data.get('_honey') ?? '').trim()) throw new Error('Invalid submission');

      const res = await fetch(FORMSPREE_URL, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
        signal: controller.signal,
      });
      if (!res.ok) throw new Error(`Formspree responded ${res.status}`);
      form.reset();
      setStatus('success');
      onSuccess('Message sent! I will get back to you shortly.');
    } catch {
      setStatus('error');
      onError('Something went wrong sending your message. Please try again or email me directly.');
    } finally {
      window.clearTimeout(timeout);
    }
  };

  const inputCls = (hasError: boolean) =>
    [
      'w-full rounded-lg border bg-white px-4 py-3 text-sm text-slate-800 outline-none transition-all duration-200 placeholder:text-slate-400',
      'focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 dark:bg-slate-900/70 dark:text-slate-200',
      hasError
        ? 'border-red-400 dark:border-red-500'
        : 'border-slate-300 hover:border-slate-400 dark:border-slate-700 dark:hover:border-slate-600',
    ].join(' ');

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" />

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
            Name
          </label>
          <input id="name" name="name" type="text" required maxLength={100} autoComplete="name" placeholder="Your name" aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-error' : undefined} className={inputCls(!!errors.name)} />
          {errors.name && <p id="name-error" className="mt-1 text-xs text-red-500">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
            Email
          </label>
          <input id="email" name="email" type="email" required maxLength={254} autoComplete="email" placeholder="you@company.com" aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-error' : undefined} className={inputCls(!!errors.email)} />
          {errors.email && <p id="email-error" className="mt-1 text-xs text-red-500">{errors.email}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          maxLength={5000}
          autoComplete="off"
          placeholder="Tell me about the role or operation you're hiring for..."
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'message-error' : undefined}
          className={`${inputCls(!!errors.message)} resize-none`}
        />
        {errors.message && <p id="message-error" className="mt-1 text-xs text-red-500">{errors.message}</p>}
      </div>

      <button
        type="submit"
        disabled={status === 'sending'}
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand-500 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {status === 'sending' ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" /> Sending...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" /> Send Message
          </>
        )}
      </button>
    </form>
  );
}

interface ContactProps {
  onToast: (msg: string, type?: 'success' | 'error') => void;
}

export default function Contact({ onToast }: ContactProps) {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      onToast('Email copied to clipboard');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      onToast('Could not copy — ' + EMAIL, 'error');
    }
  };

  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
      <div className="reveal mb-12 max-w-2xl">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-brand-500 dark:text-blue-400">
          06 · Contact
        </p>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl dark:text-white">
          Operations, Coordination &amp; Dispatch
        </h2>
        <p className="mt-3 text-slate-500 dark:text-slate-400">
          Open to opportunities in logistics operations, coordination, dispatch, and supply chain management.
        </p>
      </div>

      <div className="grid gap-10 lg:grid-cols-5">
        <div className="space-y-4 lg:col-span-2">
          <a
            href={`mailto:${EMAIL}`}
            onClick={(event) => {
              event.preventDefault();
              void copyEmail();
              window.location.href = `mailto:${EMAIL}`;
            }}
            className="group flex w-full items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-500/40 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-blue-500/40"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-500/10 text-brand-500 dark:bg-blue-500/10 dark:text-blue-400">
              <Mail className="h-5 w-5" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-semibold text-navy-900 dark:text-white">Email</span>
              <span className="block truncate font-mono text-sm text-slate-500 dark:text-slate-400">
                {EMAIL}
              </span>
            </span>
            {copied ? (
              <Check className="h-4 w-4 shrink-0 text-signal-500" />
            ) : (
              <Copy className="h-4 w-4 shrink-0 text-slate-400 transition-colors group-hover:text-brand-500" />
            )}
          </a>

          <a
            href={`tel:${PHONE.replace(/\s/g, '')}`}
            className="group flex w-full items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-500/40 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-blue-500/40"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-signal-500/10 text-signal-500">
              <Phone className="h-5 w-5" />
            </span>
            <span className="flex-1">
              <span className="block text-sm font-semibold text-navy-900 dark:text-white">Phone</span>
              <span className="block text-sm text-slate-500 dark:text-slate-400">{PHONE}</span>
            </span>
          </a>

          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex w-full items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-500/40 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-blue-500/40"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-500/10 text-brand-500 dark:bg-blue-500/10 dark:text-blue-400">
              <Linkedin className="h-5 w-5" />
            </span>
            <span className="flex-1">
              <span className="block text-sm font-semibold text-navy-900 dark:text-white">LinkedIn</span>
              <span className="block text-sm text-slate-500 dark:text-slate-400">
                linkedin.com/in/kfrroku
              </span>
            </span>
          </a>

          <div className="flex w-full items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/60">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-signal-500/10 text-signal-500">
              <MapPin className="h-5 w-5" />
            </span>
            <span>
              <span className="block text-sm font-semibold text-navy-900 dark:text-white">Tiranë, Albania</span>
              <span className="inline-flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
                <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-signal-500" />
                Available · On-site or remote
              </span>
            </span>
          </div>
        </div>

        <div className="reveal rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-3 dark:border-slate-800 dark:bg-slate-900/60">
          <ContactForm
            onSuccess={(m) => onToast(m, 'success')}
            onError={(m) => onToast(m, 'error')}
          />
        </div>
      </div>
    </section>
  );
}

export function Toast({ message, type, onClose }: { message: string; type: 'success' | 'error'; onClose: () => void }) {
  return (
    <div
      role={type === 'error' ? 'alert' : 'status'}
      aria-live={type === 'error' ? 'assertive' : 'polite'}
      className={`no-print fixed bottom-6 left-1/2 z-[60] flex -translate-x-1/2 items-center gap-3 rounded-xl px-5 py-3 text-sm font-medium text-white shadow-xl animate-fade-in-up ${
        type === 'success' ? 'bg-signal-500' : 'bg-red-500'
      }`}
    >
      {type === 'success' ? <Check className="h-4 w-4" /> : <X className="h-4 w-4" />}
      {message}
      <button onClick={onClose} aria-label="Dismiss" className="opacity-70 transition-opacity hover:opacity-100">
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
