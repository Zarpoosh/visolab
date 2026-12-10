"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";

import type { Dict, Locale } from "@/lib/i18n";
import LocaleSwitch from "./LocaleSwitch";
import ThemeToggle from "./ThemeToggle";

export default function Navbar({ d, locale }: { d: Dict; locale: Locale }) {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/60 bg-slate-800 backdrop-blur-xl dark:border-white/10 dark:bg-[#070d1f]/80">
      <div className="container-x flex h-16 items-center justify-between gap-4">
        {/* Logo */}
        <Link
          href={`/${locale}`}
          onClick={closeMenu}
          className="flex items-center"
        >
          <Image
            src="/images/logo2.png"
            alt="VisoLab Logo"
            width={165}
            height={55}
            priority
            // className="h-14 w-auto object-contain"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-6 text-sm md:flex" >
          {d.nav.map((n) => (
            <Link
              key={n.href}
              href={`/${locale}${n.href === "/" ? "" : n.href}`}
              className="text-lg transition-colors text-slate-200 duration-200 hover:text-blue-400"
            >
              {n.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Actions + Mobile Controls */}
        <div className="flex items-center gap-3">
          <LocaleSwitch locale={locale} />

          <ThemeToggle />

          {/* Desktop CTA */}
          <Link
            href={`/${locale}/contact`}
            onClick={closeMenu}
            style={{
              background:
                "linear-gradient(88deg, rgba(0,221,237,0.7) 0%, rgba(87,117,199,0.79) 50%, rgba(114,52,191,0.81) 100%)",
            }}
            className="btn-primary mt-auto flex w-full justify-center text-white"
          >
            {d.cta.consult}
          </Link>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/70 bg-white/60 text-slate-800 shadow-sm transition-all duration-300 hover:bg-slate-100 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10 md:hidden"
          >
            <span className="relative flex h-5 w-5 items-center justify-center">
              <Menu
                size={21}
                className={`absolute transition-all duration-300 ${
                  isOpen
                    ? "rotate-90 scale-0 opacity-0"
                    : "rotate-0 scale-100 opacity-100"
                }`}
              />

              <X
                size={21}
                className={`absolute transition-all duration-300 ${
                  isOpen
                    ? "rotate-0 scale-100 opacity-100"
                    : "-rotate-90 scale-0 opacity-0"
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Glass Dropdown */}
      <div
        id="mobile-navigation"
        aria-hidden={!isOpen}
        inert={!isOpen}
        className={`absolute left-0 right-0 top-full overflow-hidden border-b border-slate-200/60 bg-white/85 shadow-xl shadow-slate-900/5 backdrop-blur-2xl transition-all duration-300 ease-in-out dark:border-white/10 dark:bg-[#070d1f]/90 md:hidden ${
          isOpen
            ? "max-h-[500px] translate-y-0 opacity-100"
            : "pointer-events-none max-h-0 -translate-y-2 opacity-0"
        }`}
      >
        <nav className="container-x flex flex-col gap-1 py-4">
          {d.nav.map((n, index) => (
            <Link
              key={n.href}
              href={`/${locale}${n.href === "/" ? "" : n.href}`}
              onClick={closeMenu}
              style={{
                transitionDelay: isOpen ? `${index * 40}ms` : "0ms",
              }}
              className={`rounded-xl px-4 py-3 text-base font-medium text-slate-700 transition-all duration-300 hover:bg-slate-100 hover:text-brand dark:text-slate-200 dark:hover:bg-white/10 ${
                isOpen
                  ? "translate-x-0 opacity-100"
                  : "-translate-x-3 opacity-0"
              }`}
            >
              {n.label}
            </Link>
          ))}

          {/* Mobile CTA */}
          <Link
            href={`/${locale}/contact`}
            onClick={closeMenu}
            style={{
              background:
                "linear-gradient(88deg, rgba(0,221,237,0.7) 0%, rgba(87,117,199,0.79) 50%, rgba(114,52,191,0.81) 100%)",
            }}
            className="btn-primary mt-3 flex w-full justify-center text-white"
          >
            {d.cta.consult}
          </Link>
        </nav>
      </div>
    </header>
  );
}
