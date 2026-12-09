import Link from "next/link";
import type { Dict, Locale } from "@/lib/i18n";
import LocaleSwitch from "./LocaleSwitch";
import ThemeToggle from "./ThemeToggle";
import Image from "next/image";

export default function Navbar({ d, locale }: { d: Dict; locale: Locale }) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/60 bg-white/80 backdrop-blur dark:border-white/10 dark:bg-[#070d1f]/80">
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <Link href={`/${locale}`} className="flex items-center ">
          <Image
            src="/images/logo2.png"
            alt="VisoLab Logo"
            width={165}
            height={55}
            priority
            className="h-22  w-auto object-contain"
          />
        </Link>
        <nav className="hidden items-center gap-6 text-sm md:flex">
          {d.nav.map((n) => (
            <Link
              key={n.href}
              href={`/${locale}${n.href === "/" ? "" : n.href}`}
              className="hover:text-brand text-lg"
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <LocaleSwitch locale={locale} />
          <ThemeToggle />
          <Link
            href={`/${locale}/contact`}
            className="btn-primary hidden sm:inline-flex"
          >
            {d.cta.consult}
          </Link>
        </div>
      </div>
    </header>
  );
}
