'use client';
import { useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useClickOutside } from '@/hooks/useClickOutside';
import { countries } from '@/lib/countries';
import type { Locale } from '@/lib/i18n';
import { fieldCls } from './styles';

// Persian/Arabic digits -> Latin
const toLatin = (v: string) => v.replace(/[۰-۹٠-٩]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹٠١٢٣٤٥٦٧٨٩'.indexOf(d) % 10));

export default function PhoneInput({ id, locale }: { id: string; locale: Locale }) {
  const [country, setCountry] = useState(countries[0]);
  const [number, setNumber] = useState('');
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useClickOutside(ref, () => setOpen(false), open);

  const digits = number.replace(/^0+/, '');
  const { Flag } = country;

  return (
    <div ref={ref} dir="ltr" className="relative flex gap-2">
      <button type="button" aria-haspopup="listbox" aria-expanded={open} onClick={() => setOpen((o) => !o)} className={`${fieldCls} flex !w-auto shrink-0 items-center gap-2`}>
        <Flag className="h-3.5 w-5 rounded-sm" aria-hidden />
        <span>{country.dial}</span>
        <ChevronDown size={14} aria-hidden />
      </button>
      <input
        id={id}
        type="tel"
        inputMode="numeric"
        autoComplete="tel-national"
        required
        minLength={6}
        maxLength={15}
        value={number}
        onChange={(e) => setNumber(toLatin(e.target.value).replace(/\D/g, ''))}
        className={fieldCls}
      />
      <input type="hidden" name="phone" value={digits ? country.dial + digits : ''} readOnly />
      {open && (
        <ul role="listbox" className="absolute left-0 top-full z-20 mt-2 max-h-56 w-64 overflow-auto rounded-xl border border-slate-200 bg-white p-1 shadow-xl dark:border-white/10 dark:bg-slate-900">
          {countries.map((c) => (
            <li key={c.code} role="option" aria-selected={c.code === country.code}>
              <button type="button" onClick={() => { setCountry(c); setOpen(false); }} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-slate-100 dark:hover:bg-white/10">
                <c.Flag className="h-3.5 w-5 rounded-sm" aria-hidden />
                <span className="flex-1 text-start" dir="auto">{c.name[locale]}</span>
                <span className="opacity-60">{c.dial}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
