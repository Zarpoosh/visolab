"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, type Locale } from "@/lib/i18n";
import { Globe2, ChevronDown, Check } from "lucide-react";

export default function LocaleSwitch({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // حفظ مسیر فعلی هنگام تغییر زبان
  const rest = pathname.split("/").slice(2).join("/");

  const getLocaleHref = (l: Locale) =>
    `/${l}${rest ? `/${rest}` : ""}`;

  // بستن منو با کلیک خارج از آن
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setIsOpen(false);
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>

      {/* Dropdown Trigger */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Change language"
        aria-expanded={isOpen}
        aria-haspopup="true"
        className="group flex h-7 w-20 items-center gap-2 rounded-xl border border-slate-200/70 bg-white/60 px-3 text-sm font-semibold text-slate-700 shadow-sm backdrop-blur-xl transition-all duration-300 hover:border-brand/30 hover:bg-slate-100 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
      >
        <Globe2
          size={17}
          className="text-brand transition-transform duration-500 group-hover:rotate-180"
        />

        <span>{locale.toUpperCase()}</span>

        <ChevronDown
          size={15}
          className={`opacity-60 transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Glass Dropdown Menu */}
      <div
        aria-hidden={!isOpen}
        className={`absolute right-0 top-full z-[60] mt-3 min-w-[145px] origin-top-right rounded-2xl border border-slate-200/70 bg-white/85 p-1.5 shadow-xl shadow-slate-900/10 backdrop-blur-2xl transition-all duration-300 dark:border-white/10 dark:bg-[#101a30]/90 dark:shadow-black/20 ${
          isOpen
            ? "translate-y-0 scale-100 opacity-100"
            : "pointer-events-none -translate-y-2 scale-95 opacity-0"
        }`}
      >
        {locales.map((l) => {
          const active = l === locale;

          return (
            <Link
              key={l}
              href={getLocaleHref(l)}
              onClick={() => setIsOpen(false)}
              tabIndex={isOpen ? 0 : -1}
              className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200 ${
                active
                  ? "bg-brand/10 text-brand"
                  : "text-slate-600 hover:bg-slate-100 hover:text-brand dark:text-slate-300 dark:hover:bg-white/10"
              }`}
            >
              <span>{l.toUpperCase()}</span>

              {active && (
                <Check size={16} className="text-brand" />
              )}
            </Link>
          );
        })}
      </div>
    </div>
  );
}