import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { COOKIE, fetchOwnParticipations, readToken, sessionConfigured } from '../_lib';

export const dynamic = 'force-dynamic';

export async function GET() {
  if (!sessionConfigured()) {
    return NextResponse.json({ authenticated: false });
  }
  const jar = await cookies();
  const email = readToken(jar.get(COOKIE)?.value);
  if (!email) {
    return NextResponse.json({ authenticated: false });
  }
  try {
    const participations = await fetchOwnParticipations(email);
    return NextResponse.json({ authenticated: true, email, participations });
  } catch {
    return NextResponse.json({ authenticated: true, email, participations: [], degraded: true });
  }
}
