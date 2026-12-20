import { NextResponse } from 'next/server';
import { COOKIE } from '../_lib';

export const dynamic = 'force-dynamic';

export async function POST() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE, '', { httpOnly: true, maxAge: 0, path: '/' });
  return res;
}
