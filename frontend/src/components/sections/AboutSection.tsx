import Link from 'next/link';
import Badge from '@/components/common/Badge';
import Reveal from '@/components/common/Reveal';
import type { Dict, Locale } from '@/lib/i18n';

export default function AboutSection({ d, locale }: { d: Dict; locale: Locale }) {
  const a = d.about;
  return (
    <section className="container-x max-w-3xl py-16 md:py-24">
      <Reveal className="space-y-4">
        <Badge>{a.eyebrow}</Badge>
        <h1 className="text-3xl font-bold sm:text-4xl">{a.title}</h1>
      </Reveal>
      <div className="mt-6 space-y-4 leading-8 text-slate-600 dark:text-slate-300">
        {a.paragraphs.map((p, i) => (
          <Reveal key={p} delay={(i + 1) * 150}><p>{p}</p></Reveal>
        ))}
      </div>
      <Reveal delay={600} className="mt-8 flex flex-wrap gap-3">
        <Link href={`/${locale}/card`} className="btn-primary bg-brand-gradient text-white">{a.cardLink}</Link>
        <Link href={`/${locale}/contact`} className="btn-ghost">{a.contactLink}</Link>
      </Reveal>
    </section>
  );
}
