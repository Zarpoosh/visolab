'use client';
import { useState, type FormEvent } from 'react';
import { Send } from 'lucide-react';
import type { Dict, Locale } from '@/lib/i18n';
import FormField from './FormField';
import PhoneInput from './PhoneInput';
import { fieldCls } from './styles';

type Status = 'idle' | 'sending' | 'ok' | 'error' | 'badPhone';

const fields = [
  { name: 'name', type: 'text', required: true, max: 80, wide: false },
  { name: 'email', type: 'email', required: true, max: 120, wide: false },
  { name: 'phone', type: 'tel', required: true, max: 15, wide: true },
  { name: 'company', type: 'text', required: false, max: 120, wide: true },
] as const;

export default function ContactForm({ t, locale }: { t: Dict['contact']; locale: Locale }) {
  const [status, setStatus] = useState<Status>('idle');
  const [resetKey, setResetKey] = useState(0);
  const feedback: Partial<Record<Status, string>> = { ok: t.success, error: t.error, badPhone: t.invalidPhone };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get('website')) return; // honeypot: bots fill hidden fields
    if (!/^\+[1-9]\d{7,14}$/.test(String(data.get('phone')))) return setStatus('badPhone');
    setStatus('sending');
    const body = Object.fromEntries([...data.entries()].filter(([k, v]) => k !== 'website' && v !== ''));
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      if (res.ok) {
        form.reset();
        setResetKey((k) => k + 1);
      }
      setStatus(res.ok ? 'ok' : 'error');
    } catch {
      setStatus('error');
    }
  }

  return (
    <form onSubmit={onSubmit} className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-xl shadow-slate-200/40 backdrop-blur-xl sm:p-8 dark:border-white/10 dark:bg-slate-900/70 dark:shadow-black/20">
      <div aria-hidden className="absolute inset-x-0 top-0 h-1 bg-brand-gradient" />
      <div className="grid gap-5 sm:grid-cols-2">
        {fields.map((f) => (
          <FormField key={f.name} id={f.name} label={t.fields[f.name]} required={f.required} className={f.wide ? 'sm:col-span-2' : ''}>
            {f.name === 'phone' ? (
              <PhoneInput key={resetKey} id="phone" locale={locale} />
            ) : (
              <input id={f.name} name={f.name} type={f.type} required={f.required} maxLength={f.max} className={fieldCls} />
            )}
          </FormField>
        ))}
        <FormField id="topic" label={t.fields.topic} required className="sm:col-span-2">
          <select id="topic" name="topic" required className={fieldCls}>
            {Object.entries(t.topics).map(([value, label]) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
        </FormField>
        <FormField id="message" label={t.fields.message} required hint={t.messageHint} className="sm:col-span-2">
          <textarea id="message" name="message" required minLength={10} maxLength={2000} rows={5} className={`${fieldCls} resize-y`} />
        </FormField>
      </div>

      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px]" />

      <button type="submit" disabled={status === 'sending'} className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-brand-gradient px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-brand/30 disabled:cursor-not-allowed disabled:opacity-60">
        {status === 'sending' ? t.sending : t.send}
        <Send size={16} className="rtl:-scale-x-100" aria-hidden />
      </button>

      <p aria-live="polite" role={status === 'ok' ? 'status' : 'alert'} className={`mt-4 rounded-xl text-sm ${status === 'ok' ? 'border border-emerald-500/20 bg-emerald-500/10 p-3 text-emerald-600 dark:text-emerald-400' : feedback[status] ? 'border border-red-500/20 bg-red-500/10 p-3 text-red-600 dark:text-red-400' : ''}`}>
        {feedback[status]}
      </p>
    </form>
  );
}
