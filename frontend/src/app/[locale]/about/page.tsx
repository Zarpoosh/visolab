import { notFound } from 'next/navigation';
import AboutSection from '@/components/sections/AboutSection';
import ServicesSection from '@/components/sections/ServicesSection';
import { getDict, isLocale } from '@/lib/i18n';
import { pageMetadata } from '@/lib/seo';

export const generateMetadata = pageMetadata('about', '/about');

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const d = await getDict(locale);
  return (
    <>
      <AboutSection d={d} locale={locale} />
      <ServicesSection d={d} />
    </>
  );
}
