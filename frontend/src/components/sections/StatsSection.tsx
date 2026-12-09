import type { Dict } from '@/lib/i18n';

export default function StatsSection({ d }: { d: Dict }) {
  return (
    <section className="container-x py-8">
      <div className="card grid grid-cols-3 gap-4 text-center">
        {d.stats.map((s) => (
          <div key={s.label}>
            <div className="text-2xl font-bold text-brand">{s.value}</div>
            <div className="text-xs text-slate-500 dark:text-slate-400">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
