import SectionHeading from '@/components/common/SectionHeading';
import type { Dict } from '@/lib/i18n';

const tones = ['from-blue-700', 'from-violet-700', 'from-emerald-700'];

export default function ProjectsSection({ d }: { d: Dict }) {
  const p = d.projects;
  return (
    <section id="projects" className="container-x scroll-mt-20 py-12">
      <SectionHeading eyebrow={p.eyebrow} title={p.title} />
      <div className="grid gap-4 md:grid-cols-3">
        {p.items.map((i, idx) => (
          <article key={i.name} className={`flex h-44 flex-col justify-end rounded-2xl bg-gradient-to-br ${tones[idx % tones.length]} to-slate-900 p-4 text-white`}>
            <h3 className="font-semibold">{i.name}</h3>
            <p className="text-xs opacity-80">{i.desc}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
