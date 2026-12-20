import { NextResponse } from 'next/server';
import {
  COOKIE,
  SESSION_HOURS,
  fetchOwnRaw,
  issueToken,
  passcodeMatches,
  sessionConfigured,
} from '../_lib';

export const dynamic = 'force-dynamic';

const hits = new Map<string, number[]>();
function rateLimited(ip: string): boolean {
  const now = Date.now();
  const w = (hits.get(ip) ?? []).filter((t) => now - t < 60_000);
  if (w.length >= 5) return true;
  w.push(now);
  hits.set(ip, w);
  return false;
}

export async function POST(request: Request) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() ?? 'unknown';
  if (rateLimited(ip)) {
    return NextResponse.json({ error: 'Too many attempts — try again in a minute.' }, { status: 429 });
  }
  if (!sessionConfigured()) {
    return NextResponse.json({ error: 'Sign-in is not configured on this deployment yet.' }, { status: 503 });
  }

  let email = '';
  let passcode = '';
  try {
    const body = await request.json();
    email = typeof body?.paypalEmail === 'string' ? body.paypalEmail.trim() : '';
    passcode = typeof body?.passcode === 'string' ? body.passcode : '';
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }
  if (!email || !passcode) {
    return NextResponse.json({ error: 'PayPal email and passcode are required.' }, { status: 400 });
  }

  let mine: Awaited<ReturnType<typeof fetchOwnRaw>> = [];
  try {
    mine = await fetchOwnRaw(email);
  } catch {
    return NextResponse.json({ error: 'Ledger unreachable — try again later.' }, { status: 502 });
  }

  const matched = mine.some(
    (t: any) =>
      t?.metadata?.auth_salt &&
      t?.metadata?.auth_hash &&
      passcodeMatches(t.metadata.auth_salt, t.metadata.auth_hash, passcode),
  );

  if (!matched) {
    await new Promise((r) => setTimeout(r, 600));
    return NextResponse.json(
      {
        error:
          mine.length === 0
            ? 'No registration found for that PayPal email.'
            : mine.every((t: any) => !t?.metadata?.auth_hash)
              ? 'No passcode was set at registration — contact hello@devproflow.com.'
              : 'Invalid passcode.',
      },
      { status: 401 },
    );
  }

  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE, issueToken(email), {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    maxAge: SESSION_HOURS * 3600,
    path: '/',
  });
  return res;
}
