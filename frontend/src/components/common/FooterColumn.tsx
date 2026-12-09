export default function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
    return (
      <div className="space-y-3">
        <h3 className="text-sm font-semibold">{title}</h3>
        <div className="flex flex-col gap-2 text-sm text-slate-500 dark:text-slate-400">{children}</div>
      </div>
    );
  }
  