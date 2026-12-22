import { Inter, Vazirmatn } from 'next/font/google';
import { notFound } from 'next/navigation';
import { ThemeProvider } from 'next-themes';
import BackToTop from '@/components/common/BackToTop';
import Footer from '@/components/layout/Footer';
import Navbar from '@/components/layout/Navbar';
import JsonLd from '@/components/seo/JsonLd';
import { siteConfig } from '@/config/site';
import { dirOf, getDict, isLocale, locales } from '@/lib/i18n';
import { pageMetadata } from '@/lib/seo';
import '../globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const vazir = Vazirmatn({ subsets: ['arabic', 'latin'], variable: '--font-vazir' });

type Props = { children: React.ReactNode; params: Promise<{ locale: string }> };

export const generateStaticParams = () => locales.map((locale) => ({ locale }));
export const generateMetadata = pageMetadata('home', '');

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const d = await getDict(locale);
  const organization = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: d.brand,
    url: siteConfig.url,
    logo: `${siteConfig.url}/images/logo2.png`,
    email: siteConfig.email,
    telephone: siteConfig.phone,
  };
  return (
    <html lang={locale} dir={dirOf(locale)} suppressHydrationWarning className={`${inter.variable} ${vazir.variable}`}>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <JsonLd data={organization} />
          <Navbar d={d} locale={locale} />
          <main>{children}</main>
          <Footer d={d} locale={locale} />
          <BackToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
