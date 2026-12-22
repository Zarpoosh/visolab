import { notFound } from 'next/navigation';
import CtaBanner from '@/components/sections/CtaBanner';
import Hero from '@/components/sections/Hero';
import ProjectsSection from '@/components/sections/ProjectsSection';
import ServicesSection from '@/components/sections/ServicesSection';
import StatsSection from '@/components/sections/StatsSection';
import Reveal from '@/components/common/Reveal';
import { getDict, isLocale } from '@/lib/i18n';

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const d = await getDict(locale);
  return (
    <>
      <Hero d={d} locale={locale} />
      <ServicesSection d={d} />
      <Reveal><ProjectsSection d={d} /></Reveal>
      <Reveal><StatsSection d={d} /></Reveal>
      <Reveal><CtaBanner d={d} locale={locale} /></Reveal>
    </>
  );
}
