import { NextResponse } from 'next/server';
import { timingSafeEqual } from 'node:crypto';

export const dynamic = 'force-dynamic';

/*
 * Owner-only view of open-share participations (join ledger rows).
 * Gate: POST { code } — same DEVPROFLOW_LANDING_OWNER_ACCESS_CODE as /api/owner.
 * Returns operational fields only (name/contact/product/amount/status) —
 * auth material (auth_salt/auth_hash) is stripped before leaving the route.
 */

function codeMatches(code: string, expected: string): boolean {
  const a = new Uint8Array(Buffer.from(code, 'utf8'));
  const b = new Uint8Array(Buffer.from(expected, 'utf8'));
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function POST(request: Request) {
  const expected = process.env.DEVPROFLOW_LANDING_OWNER_ACCESS_CODE;
  const base = process.env.DEVPROFLOW_TREASURY_API_URL?.replace(/\/$/, '');
  const key = process.env.DEVPROFLOW_TREASURY_API_KEY;
  if (!expected || !base || !key) {
    return NextResponse.json(
      { error: 'Participation console is not configured on this deployment.' },
      { status: 503 },
    );
  }

  let code = '';
  try {
    const body = await request.json();
    code = typeof body?.code === 'string' ? body.code : '';
  } catch {
    code = '';
  }
  if (!code || !codeMatches(code, expected)) {
    await new Promise((r) => setTimeout(r, 800));
    return NextResponse.json({ error: 'Invalid access code.' }, { status: 401 });
  }

  try {
    const res = await fetch(`${base}/transactions?provider=paypal&limit=1000`, {
      headers: { 'X-API-Key': key },
      signal: AbortSignal.timeout(8000),
      cache: 'no-store',
    });
    if (!res.ok) {
      return NextResponse.json({ error: 'Ledger unavailable — try again later.' }, { status: 502 });
    }
    const data = await res.json();
    const rows = (data?.data ?? [])
      .filter((t: any) => t?.metadata?.source === 'devproflow-invest-join')
      .map((t: any) => ({
        reference: t.id,
        status: t.status,
        product: t.metadata?.product ?? '',
        productLabel: t.metadata?.product_label ?? t.metadata?.product ?? '',
        amountUsd: t.amount,
        sharePct: t.metadata?.est_share_pct ?? null,
        investorName: t.metadata?.investor_name ?? '',
        contactEmail: t.metadata?.contact_email ?? '',
        payoutPaypalEmail: t.metadata?.payout_paypal_email ?? '',
        createdAt: t.created_at,
        providerRef: t.provider_ref ?? null,
      }));
    return NextResponse.json({ data: rows });
  } catch {
    return NextResponse.json({ error: 'Could not reach the ledger — try again later.' }, { status: 502 });
  }
}
