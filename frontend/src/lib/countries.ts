import type { ComponentType, ComponentProps } from 'react';
import { AE, AF, CA, CN, DE, FR, GB, IN, IQ, IR, RU, TR, US } from 'country-flag-icons/react/3x2';

export type Country = {
  code: string;
  dial: string;
  name: { en: string; fa: string };
  Flag: ComponentType<ComponentProps<typeof IR>>;
};
// Add more countries here (and import their flag above).
export const countries: Country[] = [
  { code: 'IR', dial: '+98', name: { en: 'Iran', fa: 'ایران' }, Flag: IR },
  { code: 'US', dial: '+1', name: { en: 'United States', fa: 'ایالات متحده' }, Flag: US },
  { code: 'CA', dial: '+1', name: { en: 'Canada', fa: 'کانادا' }, Flag: CA },
  { code: 'GB', dial: '+44', name: { en: 'United Kingdom', fa: 'بریتانیا' }, Flag: GB },
  { code: 'DE', dial: '+49', name: { en: 'Germany', fa: 'آلمان' }, Flag: DE },
  { code: 'FR', dial: '+33', name: { en: 'France', fa: 'فرانسه' }, Flag: FR },
  { code: 'TR', dial: '+90', name: { en: 'Türkiye', fa: 'ترکیه' }, Flag: TR },
  { code: 'AE', dial: '+971', name: { en: 'UAE', fa: 'امارات' }, Flag: AE },
  { code: 'IQ', dial: '+964', name: { en: 'Iraq', fa: 'عراق' }, Flag: IQ },
  { code: 'AF', dial: '+93', name: { en: 'Afghanistan', fa: 'افغانستان' }, Flag: AF },
  { code: 'RU', dial: '+7', name: { en: 'Russia', fa: 'روسیه' }, Flag: RU },
  { code: 'IN', dial: '+91', name: { en: 'India', fa: 'هند' }, Flag: IN },
  { code: 'CN', dial: '+86', name: { en: 'China', fa: 'چین' }, Flag: CN },
];
