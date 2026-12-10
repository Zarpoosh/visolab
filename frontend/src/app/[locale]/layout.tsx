import type { Metadata } from "next";
import { Inter, Vazirmatn } from "next/font/google";
import { notFound } from "next/navigation";
import { ThemeProvider } from "next-themes";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import { dirOf, getDict, isLocale, locales } from "@/lib/i18n";
import BackToTop from "@/components/common/BackToTop";

import "../globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const vazir = Vazirmatn({
  subsets: ["arabic", "latin"],
  variable: "--font-vazir",
});

type Props = { children: React.ReactNode; params: Promise<{ locale: string }> };

export const generateStaticParams = () => locales.map((locale) => ({ locale }));

export async function generateMetadata({
  params,
}: Pick<Props, "params">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const d = await getDict(locale);
  return { title: d.brand, description: d.hero.subtitle };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const d = await getDict(locale);
  return (
    <html
      lang={locale}
      dir={dirOf(locale)}
      suppressHydrationWarning
      className={`${inter.variable} ${vazir.variable}`}
    >
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Navbar d={d} locale={locale} />
          <main>{children}</main>
          <Footer d={d} locale={locale} />
          <BackToTop />
        </ThemeProvider>
      </body>
    </html>
  );
  19;
}
