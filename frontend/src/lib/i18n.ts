import type en from '@/messages/en';

export const locales = ['en', 'fa'] as const;
export type Locale = (typeof locales)[number];
export type Dict = typeof en;
export const defaultLocale: Locale = 'en';

export const isLocale = (v: string): v is Locale => (locales as readonly string[]).includes(v);
export const dirOf = (l: Locale) => (l === 'fa' ? 'rtl' : 'ltr');

const loaders = { en: () => import('@/messages/en'), fa: () => import('@/messages/fa') };
export const getDict = async (l: Locale): Promise<Dict> => (await loaders[l]()).default;
