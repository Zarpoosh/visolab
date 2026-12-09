'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { locales, type Locale } from '@/lib/i18n';

export default function LocaleSwitch({ locale }: { locale: Locale }) {
  const rest = usePathname().split('/').slice(2).join('/');
  return (
    <div className="flex gap-2 text-xs font-medium">
      {locales.map((l) => (
        <Link key={l} href={`/${l}/${rest}`} className={l === locale ? 'text-brand' : 'opacity-60 hover:opacity-100'}>
          {l.toUpperCase()}
        </Link>
      ))}
    </div>
  );
}
