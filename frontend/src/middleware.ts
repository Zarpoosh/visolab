import { NextRequest, NextResponse } from 'next/server';
import { defaultLocale, locales } from '@/lib/i18n';

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (locales.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`))) return NextResponse.next();
  const preferred = req.headers.get('accept-language')?.toLowerCase().startsWith('fa') ? 'fa' : defaultLocale;
  req.nextUrl.pathname = `/${preferred}${pathname}`;
  return NextResponse.redirect(req.nextUrl);
}

export const config = { matcher: ['/((?!_next|api|.*\\..*).*)'] };
