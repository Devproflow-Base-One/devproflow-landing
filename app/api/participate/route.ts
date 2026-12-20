import { NextResponse } from 'next/server';
import { createHash, randomBytes } from 'node:crypto';

export const dynamic = 'force-dynamic';

/*
 * Open-share participation intake — registers an investor payout account in
 * lumina-treasury (master ledger) and records the intended contribution as a
 * PENDING deposit. Nothing is charged here: the written confirmation + the
 * investor's own PayPal transfer are what make it real.
 *
 * Server-side only. Treasury is an internal service (docker network) —
 * the browser never talks to it and never sees the API key.
 * If the env vars are unset on this deployment this route answers 503.
 */

const POOL: Record<string, { label: string; entryValUsd: number }> = {
  'marktbit': { label: 'MarktBit', entryValUsd: 54000 },
  'auroratoday': { label: 'AuroraToday', entryValUsd: 49000 },
  'nutrigo': { label: 'NutriGo (B2C + dapur)', entryValUsd: 30000 },

  'goodsbooks': { label: 'Goods & Books', entryValUsd: 12600 },
  'paybridge': { label: 'PayBridge', entryValUsd: 5400 },
  'extension-network': { label: 'Extension network', entryValUsd: 3600 },
  'luminaflix': { label: 'LuminaFlix', entryValUsd: 2200 },
  'pdf-studio': { label: 'PDF Studio', entryValUsd: 1800 },
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MIN_USD = 10;
const MAX_USD = 1_000_000;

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
  const ip =
    request.headers.get('x-forwarded-for')?.split(',')[0].trim() ?? 'unknown';
  if (rateLimited(ip)) {
    return NextResponse.json({ error: 'Too many requests — try again in a minute.' }, { status: 429 });
  }

  let body: Record<string, unknown> = {};
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }

  // Honeypot — real users never fill this field.
  if (typeof body.website === 'string' && body.website.length > 0) {
    return NextResponse.json({ ok: true });
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const paypalEmail = typeof body.paypalEmail === 'string' ? body.paypalEmail.trim() : '';
  const product = typeof body.product === 'string' ? body.product.trim() : '';
  const amountUsd = Number(body.amountUsd);
  const termsAccepted = body.termsAccepted === true;
  const passcode = typeof body.passcode === 'string' ? body.passcode : '';

  const pool = POOL[product];
  if (!pool) return NextResponse.json({ error: 'Unknown product.' }, { status: 400 });
  if (name.length < 2 || name.length > 80)
    return NextResponse.json({ error: 'Name is required (2–80 chars).' }, { status: 400 });
  if (!EMAIL_RE.test(email))
    return NextResponse.json({ error: 'A valid contact email is required.' }, { status: 400 });
  if (!EMAIL_RE.test(paypalEmail))
    return NextResponse.json({ error: 'A valid PayPal email is required for distributions.' }, { status: 400 });
  if (!Number.isFinite(amountUsd) || amountUsd < MIN_USD || amountUsd > MAX_USD)
    return NextResponse.json({ error: `Amount must be between $${MIN_USD} and $${MAX_USD.toLocaleString()}.` }, { status: 400 });
  if (!termsAccepted)
    return NextResponse.json({ error: 'The participation terms must be accepted.' }, { status: 400 });
  if (passcode.length < 6 || passcode.length > 64)
    return NextResponse.json({ error: 'A dashboard passcode of 6–64 characters is required.' }, { status: 400 });

  const base = process.env.DEVPROFLOW_TREASURY_API_URL?.replace(/\/$/, '');
  const key = process.env.DEVPROFLOW_TREASURY_API_KEY;
  if (!base || !key) {
    return NextResponse.json(
      { error: 'Registration is not configured on this deployment yet — email hello@devproflow.com instead.' },
      { status: 503 },
    );
  }

  const sharePct = (amountUsd / pool.entryValUsd) * 100;
  const headers = { 'Content-Type': 'application/json', 'X-API-Key': key };
  const authSalt = passcode ? randomBytes(8).toString('hex') : null;
  const authHash = authSalt
    ? createHash('sha256').update(`${authSalt}:${passcode}`).digest('hex')
    : null;

  try {
    // 30% pool quota — sums existing PENDING+COMPLETED participations for this
    // product; a fully allocated pool is closed to new participants (terms §01).
    const listRes = await fetch(`${base}/transactions?provider=paypal&limit=1000`, {
      headers: { 'X-API-Key': key },
      signal: AbortSignal.timeout(8000),
      cache: 'no-store',
    });
    if (listRes.ok) {
      const listData = await listRes.json();
      const allocated = ((listData?.data ?? []) as any[])
        .filter(
          (t) =>
            t?.metadata?.source === 'devproflow-invest-join' &&
            t?.metadata?.product === product &&
            (t.status === 'pending' || t.status === 'completed'),
        )
        .reduce((sum, t) => sum + Number(t.amount || 0), 0);
      const capacity = pool.entryValUsd * 0.3;
      if (allocated + amountUsd > capacity) {
        return NextResponse.json(
          { error: `The ${pool.label} pool is fully allocated — it is closed to new participants.` },
          { status: 409 },
        );
      }
    }

    // Reuse the payout account when this PayPal email already registered —
    // keeps the ledger clean and makes provider_ref idempotency effective.
    let acctId = '';
    const acctListRes = await fetch(`${base}/accounts?account_type=paypal`, {
      headers: { 'X-API-Key': key },
      signal: AbortSignal.timeout(8000),
      cache: 'no-store',
    });
    if (acctListRes.ok) {
      const acctList = (await acctListRes.json())?.data ?? [];
      const existing = (acctList as any[]).find(
        (a) => a?.identifier === paypalEmail && a?.product_id === 'devproflow-invest',
      );
      if (existing?.id) acctId = existing.id;
    }
    if (!acctId) {
      const acctRes = await fetch(`${base}/accounts`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          type: 'paypal',
          asset: 'USD',
          identifier: paypalEmail,
          network: 'paypal',
          purpose: 'payout',
          product_id: 'devproflow-invest',
        }),
        signal: AbortSignal.timeout(8000),
      });
      if (!acctRes.ok) {
        return NextResponse.json({ error: 'Ledger registration failed — try again later.' }, { status: 502 });
      }
      const acctJson = await acctRes.json();
      acctId = (acctJson?.data ?? acctJson)?.id;
    }
    if (!acctId) {
      return NextResponse.json({ error: 'Ledger registration failed — try again later.' }, { status: 502 });
    }

    const txRes = await fetch(`${base}/transactions`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        account_id: acctId,
        type: 'deposit',
        amount: amountUsd.toFixed(2),
        currency: 'USD',
        provider: 'paypal',
        // Idempotency key — a double-submit/retry returns the stored row
        // instead of double-crediting the pool (ledger dedup by provider_ref).
        provider_ref: `join:${product}:${amountUsd.toFixed(2)}`,
        status: 'pending',
        description: `Open-share participation — ${pool.label} (~${sharePct.toFixed(3)}%)`,
        metadata: {
          source: 'devproflow-invest-join',
          product: product,
          product_label: pool.label,
          entry_val_usd: pool.entryValUsd,
          est_share_pct: Number(sharePct.toFixed(4)),
          investor_name: name,
          contact_email: email,
          payout_paypal_email: paypalEmail,
          terms_version: '2026-10',
          // Dashboard sign-in: salted hash only — never the passcode itself.
          ...(authSalt ? { auth_salt: authSalt, auth_hash: authHash } : {}),
        },
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!txRes.ok) {
      return NextResponse.json({ error: 'Ledger entry failed — try again later.' }, { status: 502 });
    }
    const txJson = await txRes.json();
    const tx = txJson?.data ?? txJson;

    return NextResponse.json({
      ok: true,
      reference: tx.id,
      sharePct: Number(sharePct.toFixed(4)),
    });
  } catch {
    return NextResponse.json({ error: 'Could not reach the ledger — try again later.' }, { status: 502 });
  }
}
