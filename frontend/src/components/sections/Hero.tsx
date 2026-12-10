import Link from "next/link";
import Image from "next/image";
import Badge from "@/components/common/Badge";
import type { Dict, Locale } from "@/lib/i18n";

export default function Hero({ d, locale }: { d: Dict; locale: Locale }) {
  const h = d.hero;

  return (
    <section className="relative isolate overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/hero/heroimg.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* Overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/75 to-transparent dark:from-[#080d1c]/95 dark:via-[#080d1c]/65 dark:to-transparent" />
      </div>

      {/* Hero Content */}
      <div className="container-x relative z-10 flex min-h-[600px] items-center py-20 md:min-h-[700px] md:py-28">
        <div className="max-w-2xl space-y-6">
          <Badge>{h.badge}</Badge>

          <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            {h.title} <span className="text-brand">{h.highlight}</span>{" "}
            {h.title2}
          </h1>

          <p className="max-w-xl text-base leading-8 text-slate-600 dark:text-slate-300 md:text-lg">
            {h.subtitle}
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <Link
              href={`/${locale}/#projects`}
              className="btn-primary bg-[linear-gradient(88deg,rgba(0,221,237,0.7)_0%,rgba(87,117,199,0.79)_50%,rgba(114,52,191,0.81)_100%)] text-white"
            >
              {h.primary}
            </Link>

            <Link href={`/${locale}/contact`} className="btn-ghost">
              {h.secondary}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
