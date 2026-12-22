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
    <button type="button" onClick={copy} className="group flex w-full items-center gap-2 rounded-lg px-2 py-1 text-start text-xs text-slate-200 transition hover:bg-white/10">
      <span className="text-cyan-300" aria-hidden>{icon}</span>
      <span className="flex-1 truncate" dir={ltr ? 'ltr' : undefined}>{text}</span>
      {copied ? (
        <span className="flex items-center gap-1 text-[10px] text-emerald-400"><Check size={13} />{copiedLabel}</span>
      ) : (
        <Copy size={13} className="opacity-0 transition group-hover:opacity-70 group-focus-visible:opacity-70" aria-hidden />
      )}
    </button>
  );
}
