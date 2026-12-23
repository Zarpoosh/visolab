import { notFound } from 'next/navigation';
import BusinessCard from '@/components/card/BusinessCard';
import Badge from '@/components/common/Badge';
import Reveal from '@/components/common/Reveal';
import { getDict, isLocale } from '@/lib/i18n';
import { pageMetadata } from '@/lib/seo';

export const generateMetadata = pageMetadata('card', '/card');

export default async function CardPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { card } = await getDict(locale);
  return (
    <section className="container-x flex min-h-[75vh] flex-col items-center justify-center gap-10 py-16 text-center">
      <Reveal className="space-y-3">
        <Badge>{card.eyebrow}</Badge>
        <h1 className="text-3xl font-bold sm:text-4xl">{card.title}</h1>
      </Reveal>
      <BusinessCard t={card} />
      <p className="text-sm text-slate-500 dark:text-slate-400" >{card.hint}</p>
      <a  className="text-sm text-slate-500 dark:text-slate-400 blank text-blue-400 mt-[-35px]" href='https://survey.porsline.ir/s/dQogr9XI'  target="_blank" >{card.questionary}🔗</a>

    </section>
  );
}
