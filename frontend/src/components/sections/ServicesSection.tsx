import SectionHeading from "@/components/common/SectionHeading";
import Reveal from "@/components/common/Reveal";
import type { Dict } from "@/lib/i18n";
import {
  HeartPulse,
  GraduationCap,
  Factory,
  ScanEye,
  BrainCircuit,
  Bot,
} from "lucide-react";

const serviceIcons = {
  HeartPulse,
  GraduationCap,
  Factory,
  ScanEye,
  BrainCircuit,
  Bot,
} as const;

export default function ServicesSection({ d }: { d: Dict }) {
  const s = d.services;

  return (
    <section id="services" className="container-x scroll-mt-20 py-16 md:py-20">
      <SectionHeading eyebrow={s.eyebrow} title={s.title} />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {s.items.map((i, index) => {
          const Icon =
            serviceIcons[i.icon as keyof typeof serviceIcons];

          return (
            <Reveal key={i.name} delay={index * 120} className="h-full">
            <article
              className="h-full group relative isolate overflow-hidden rounded-2xl border border-slate-200/80 bg-white/80 p-6 shadow-sm backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-blue-400/60 hover:shadow-xl hover:shadow-blue-500/10 dark:border-white/10 dark:bg-slate-900/60 dark:hover:border-cyan-400/40 dark:hover:shadow-cyan-500/10"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Background Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-blue-500/10 blur-3xl transition-all duration-700 group-hover:scale-150 group-hover:bg-blue-500/20 dark:bg-cyan-500/10"
              />

              {/* Decorative Gradient */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 dark:via-cyan-400/70"
              />

              <div className="relative z-10">
                {/* Icon */}
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 transition-all duration-300 group-hover:scale-110 group-hover:bg-blue-500/20 dark:bg-cyan-400/10">
                  <Icon
                    size={28}
                    strokeWidth={1.7}
                    className="text-blue-600 transition-colors group-hover:text-indigo-600 dark:text-cyan-400"
                    aria-hidden="true"
                  />
                </div>

                {/* Content */}
                <h3 className="mb-3 text-base font-bold tracking-tight text-slate-800 transition-colors duration-300 group-hover:text-blue-600 dark:text-white dark:group-hover:text-cyan-300">
                  {i.name}
                </h3>

                <p className="text-sm leading-7 text-slate-500 dark:text-slate-400">
                  {i.desc}
                </p>

                {/* Bottom Indicator */}
                <div className="mt-6 flex items-center gap-2">
                  <span className="h-1 w-8 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 transition-all duration-500 group-hover:w-14 dark:from-cyan-400 dark:to-blue-500" />

                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400 opacity-0 transition-all duration-500 group-hover:translate-x-1 group-hover:opacity-100 dark:text-slate-500">
                    VisoLab
                  </span>
                </div>
              </div>
            </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}