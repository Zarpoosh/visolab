import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';
import { getDict, isLocale, locales, type Dict, type Locale } from './i18n';

export function buildMetadata(locale: Locale, path: string, title: string, description: string): Metadata {
  const url = (l: string) => `/${l}${path}`;
  const images = ['/images/og.jpg'];
  return {
    metadataBase: new URL(siteConfig.url),
    title,
    description,
    alternates: {
      canonical: url(locale),
      languages: { ...Object.fromEntries(locales.map((l) => [l, url(l)])), 'x-default': url('en') },
    },
    openGraph: { title, description, url: url(locale), siteName: 'VisoLab', type: 'website', locale: locale === 'fa' ? 'fa_IR' : 'en_US', images },
    twitter: { card: 'summary_large_image', title, description, images },
  };
}

/** Usage: export const generateMetadata = pageMetadata('about', '/about'); */
export const pageMetadata =
  (key: keyof Dict['seo'], path: string) =>
  async ({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> => {
    const { locale } = await params;
    if (!isLocale(locale)) return {};
    const { title, desc } = (await getDict(locale)).seo[key];
    return buildMetadata(locale, path, title, desc);
  };
