import type { Dict } from '@/lib/i18n';

export default function Footer({ d }: { d: Dict }) {
  return (
    <footer className="mt-20 border-t border-slate-200 py-8 text-center text-sm text-slate-500 dark:border-white/10">
      © {new Date().getFullYear()} {d.brand}. {d.footer.rights}
    </footer>
  );
}
