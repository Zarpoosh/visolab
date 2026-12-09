import SectionHeading from '@/components/common/SectionHeading';
import type { Dict } from '@/lib/i18n';

export default function ServicesSection({ d }: { d: Dict }) {
  const s = d.services;
  return (
    <section id="services" className="container-x scroll-mt-20 py-12">
      <SectionHeading eyebrow={s.eyebrow} title={s.title} />
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
        {s.items.map((i) => (
          <article key={i.name} className="card space-y-2">
            <div className="text-2xl" aria-hidden>{i.icon}</div>
            <h3 className="text-sm font-semibold">{i.name}</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">{i.desc}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
