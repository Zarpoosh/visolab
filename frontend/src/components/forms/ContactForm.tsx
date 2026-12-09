'use client';
import { useState, type FormEvent } from 'react';
import type { Dict } from '@/lib/i18n';

const API = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000/api';
const textFields = ['name', 'email', 'company'] as const;
const inputCls = 'mt-1 w-full rounded-lg border border-slate-300 bg-transparent px-3 py-2 dark:border-white/20';

export default function ContactForm({ t }: { t: Dict['contact'] }) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'error'>('idle');

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get('website')) return; // honeypot: bots fill hidden fields
    setStatus('sending');
    const body = Object.fromEntries([...data.entries()].filter(([k, v]) => k !== 'website' && v !== ''));
    try {
      const res = await fetch(`${API}/contact`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      if (res.ok) form.reset();
      setStatus(res.ok ? 'ok' : 'error');
    } catch {
      setStatus('error');
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      {textFields.map((k) => (
        <label key={k} className="block text-sm">
          {t.fields[k]}
          <input name={k} type={k === 'email' ? 'email' : 'text'} required={k !== 'company'} maxLength={120} className={inputCls} />
        </label>
      ))}
      <label className="block text-sm">
        {t.fields.topic}
        <select name="topic" className={inputCls}>
          {Object.entries(t.topics).map(([value, label]) => (
            <option key={value} value={value} className="text-slate-900">{label}</option>
          ))}
        </select>
      </label>
      <label className="block text-sm">
        {t.fields.message}
        <textarea name="message" required minLength={10} maxLength={2000} rows={5} className={inputCls} />
      </label>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px]" />
      <button className="btn-primary" disabled={status === 'sending'}>{status === 'sending' ? t.sending : t.send}</button>
      <p aria-live="polite" className="text-sm">{status === 'ok' ? t.success : status === 'error' ? t.error : ''}</p>
    </form>
  );
}
