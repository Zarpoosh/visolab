import { MapPin } from 'lucide-react';
import { notFound } from 'next/navigation';
import Badge from '@/components/common/Badge';
import Reveal from '@/components/common/Reveal';
import ContactForm from '@/components/forms/ContactForm';
import { contactEntries } from '@/lib/contacts';
import { getDict, isLocale } from '@/lib/i18n';
import { pageMetadata } from '@/lib/seo';

export const generateMetadata = pageMetadata('contact', '/contact');

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const d = await getDict(locale);
  const c = d.contact;
  return (
    <section className="container-x grid gap-10 py-16 md:py-24 lg:grid-cols-[1fr_1.3fr] lg:items-start">
      <Reveal className="space-y-5">
        <Badge>{d.brand}</Badge>
        <h1 className="text-3xl font-bold sm:text-4xl">{c.title}</h1>
        <p className="leading-8 text-slate-600 dark:text-slate-300">{c.subtitle}</p>
        <ul className="space-y-3 text-sm">
          {contactEntries.map(({ key, Icon, text, href }) => (
            <li key={key}>
              <a href={href} className="flex items-center gap-3 hover:text-brand">
                <Icon size={18} className="text-brand" aria-hidden />
                <bdi dir="ltr">{text}</bdi>
              </a>
            </li>
          ))}
          <li className="flex items-center gap-3"><MapPin size={18} className="text-brand" aria-hidden />{d.card.location}</li>
        </ul>
      </Reveal>
      <Reveal delay={200}><ContactForm t={c} locale={locale} /></Reveal>
    </section>
  );
}
