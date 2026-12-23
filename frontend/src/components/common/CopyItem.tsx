'use client';
import { useState, type MouseEvent, type ReactNode } from 'react';
import { Check, Copy } from 'lucide-react';

type Props = { icon: ReactNode; text: string; value: string; copiedLabel: string; ltr?: boolean };

export default function CopyItem({ icon, text, value, copiedLabel, ltr = false }: Props) {
  const [copied, setCopied] = useState(false);

  async function copy(e: MouseEvent) {
    e.stopPropagation(); // don't flip the card
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard blocked: ignore */
    }
  }

  return (
    <button
  type="button"
  onClick={copy}
  dir="ltr"
  className="group border border-slate-600 m-0.3 flex w-full items-center gap-2 rounded-lg px-2 py-1 text-left text-xs text-slate-200 transition hover:bg-white/10"
>
  <span className="shrink-0 text-cyan-300" aria-hidden>
    {icon}
  </span>

  <span className="flex-1 truncate text-left" dir="ltr">
    {text}
  </span>

  {copied ? (
    <span className="flex shrink-0 items-center gap-1 text-[10px] text-emerald-400">
      <Check size={13} />
      {copiedLabel}
    </span>
  ) : (
    <Copy
      size={13}
      className="shrink-0 opacity-0 transition opacity-70 border- "
    />
  )}
</button>
  );
}
