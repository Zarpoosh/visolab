import { notFound } from 'next/navigation';
import ContactForm from '@/components/forms/ContactForm';
import { getDict, isLocale } from '@/lib/i18n';

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const d = await getDict(locale);
  return (
    <section className="container-x max-w-xl py-16">
      <h1 className="mb-6 text-3xl font-bold">{d.contact.title}</h1>
      <ContactForm t={d.contact} />
    </section>
  );
}
