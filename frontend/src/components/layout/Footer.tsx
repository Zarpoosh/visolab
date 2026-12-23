import Link from 'next/link';
import FooterColumn from '@/components/common/FooterColumn';
import { siteConfig } from '@/config/site';
import type { Dict, Locale } from '@/lib/i18n';

const linkCls = 'hover:text-brand';

export default function Footer({ d, locale }: { d: Dict; locale: Locale }) {
  const f = d.footer;
  const contacts = [
    { label: f.phone, value: siteConfig.phone, href: `tel:${siteConfig.phone.replace(/\s/g, '')}` },
    { label: f.email, value: siteConfig.email, href: `mailto:${siteConfig.email}` },
  ];
  return (
    <footer className="mt-20 border-t border-slate-200 dark:border-white/10">
      <div className="container-x grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-3">
          <div className="text-lg font-bold text-brand">{d.brand}</div>
          <p className="text-sm text-slate-500 dark:text-slate-400">{f.about}</p>
        </div>
        <FooterColumn title={f.links}>
          {d.nav.map((n) => (
            <Link key={n.href} href={`/${locale}${n.href === '/' ? '' : n.href}`} className={linkCls}>{n.label}</Link>
          ))}
        </FooterColumn>
        <FooterColumn title={f.contact}>
          {contacts.map((c) => (
            <a key={c.label} href={c.href} className={linkCls}>
              <span className="block text-xs opacity-70">{c.label}</span>
              <bdi dir="ltr">{c.value}</bdi>
            </a>
          ))}
        </FooterColumn>
        <FooterColumn title={f.social}>
          {siteConfig.socials.map((s) => (
            <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" className={linkCls}>{s.name}</a>
          ))}
        </FooterColumn>
      </div>
      <div className="border-t border-slate-200 py-4 text-center text-xs text-slate-500 dark:border-white/10">
        © {new Date().getFullYear()} {d.brand}. {f.rights}
      </div>
      <p className='pb-2 text-center text-xs text-slate-500 dark:border-white/10'>{f.developer}</p>
    </footer>
  );
}
