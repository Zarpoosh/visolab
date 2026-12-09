import Link from 'next/link';
import type { Dict, Locale } from '@/lib/i18n';

export default function CtaBanner({ d, locale }: { d: Dict; locale: Locale }) {
  const b = d.banner;
  return (
    <section className="container-x py-8">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-gradient-to-r from-blue-900 to-indigo-700 p-6 text-white">
        <div>
          <h2 className="text-xl font-bold">{b.title}</h2>
          <p>{b.text}</p>
        </div>
        <Link href={`/${locale}/contact`} className="btn bg-white text-slate-900 hover:bg-slate-100">{b.button}</Link>
      </div>
    </section>
  );
}
