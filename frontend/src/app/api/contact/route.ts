import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { rateLimit } from '@/lib/rateLimit';
import { contactSchema } from '@/schemas/contact';

export const runtime = 'nodejs';

const fail = (status: number) => NextResponse.json({ ok: false }, { status, headers: { 'Cache-Control': 'no-store' } });

/** Blocks cross-site form posts: the Origin host must match our own host. */
function sameOrigin(req: NextRequest) {
  const origin = req.headers.get('origin');
  if (!origin) return true;
  try {
    return new URL(origin).host === (req.headers.get('x-forwarded-host') ?? req.headers.get('host'));
  } catch {
    return false;
  }
}

export async function POST(req: NextRequest) {
  if (!sameOrigin(req)) return fail(403);
  if (!req.headers.get('content-type')?.includes('application/json')) return fail(415);
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0].trim() ?? 'unknown';
  if (!rateLimit(`contact:${ip}`)) return fail(429);
  if (Number(req.headers.get('content-length') ?? 0) > 10_000) return fail(413);

  const parsed = contactSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return fail(400);

  try {
    await prisma.contactRequest.create({ data: parsed.data });
    return NextResponse.json({ ok: true }, { headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    console.error("[CONTACT_API_ERROR]", error);
    return fail(500);
  }
}
