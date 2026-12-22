import type { MetadataRoute } from 'next';
import { siteConfig } from '@/config/site';
import { locales } from '@/lib/i18n';

const pages = ['', '/about', '/card', '/contact'];

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (l: string, p: string) => `${siteConfig.url}/${l}${p}`;
  return locales.flatMap((l) =>
    pages.map((p) => ({
      url: url(l, p),
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: p === '' ? 1 : 0.7,
      alternates: { languages: Object.fromEntries(locales.map((x) => [x, url(x, p)])) },
    })),
  );
}
