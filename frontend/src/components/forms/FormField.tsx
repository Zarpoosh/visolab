import type { ReactNode } from 'react';

type Props = { id: string; label: string; required?: boolean; hint?: string; className?: string; children: ReactNode };

export default function FormField({ id, label, required, hint, className = '', children }: Props) {
  return (
    <div className={className}>
      <label htmlFor={id} className="block text-sm font-medium text-slate-700 dark:text-slate-300">
        {label}
        {required && <span className="ms-1 text-red-500" aria-hidden>*</span>}
      </label>
      <div className="mt-2">{children}</div>
      {hint && <p className="mt-1 text-xs text-slate-400">{hint}</p>}
    </div>
  );
}
