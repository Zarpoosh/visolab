"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/i18n";
import { Globe2 } from "lucide-react";

export default function LocaleSwitch({ locale }: { locale: Locale }) {
  const pathname = usePathname();

  // حفظ مسیر فعلی هنگام تغییر زبان
  const rest = pathname.split("/").slice(2).join("/");

  // زبان مقصد
  const targetLocale: Locale = locale === "fa" ? "en" : "fa";

  const getLocaleHref = () => `/${targetLocale}${rest ? `/${rest}` : ""}`;

  return (
    <Link
      href={getLocaleHref()}
      aria-label={`Switch language to ${targetLocale.toUpperCase()}`}
      title={`Switch to ${targetLocale.toUpperCase()}`}
      className="
       group relative flex h-10 w-10 min-w-10 shrink-0 aspect-square
      items-center justify-center rounded-full
      border dark:border-slate-700
    text-white
      transition-all duration-300
      hover:bg-white/10
      active:scale-95
      "
    >
      <span className="absolute inset-0 rounded-full bg-brand/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <span className="relative flex flex-col items-center justify-center">
        {/* <Globe2
          size={15}
          className="mb-0.5 text-brand transition-transform duration-500 group-hover:rotate-180"
        /> */}

        <span className="text-xs font-bold tracking-wide text-slate-300">
          {targetLocale.toUpperCase()}
        </span>
      </span>
    </Link>
  );
}
