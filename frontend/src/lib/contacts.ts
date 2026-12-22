import { Mail, Phone } from 'lucide-react';
import { siteConfig } from '@/config/site';

const rawPhone = siteConfig.phone.replace(/\s/g, '');

export const contactEntries = [
  { key: 'phone', Icon: Phone, text: siteConfig.phone, value: rawPhone, href: `tel:${rawPhone}` },
  { key: 'email', Icon: Mail, text: siteConfig.email, value: siteConfig.email, href: `mailto:${siteConfig.email}` },
] as const;
