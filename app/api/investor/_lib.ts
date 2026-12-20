import { createHash, createHmac, timingSafeEqual } from 'node:crypto';

/*
 * Investor session — HMAC-signed cookie `dpv_inv`.
 * No database: auth material lives inside treasury transaction metadata
 * (auth_salt/auth_hash written by /api/participate); the cookie only
 * proves "this browser passed the passcode check for this PayPal email".
 */

export const COOKIE = 'dpv_inv';
export const SESSION_HOURS = 12;

function secret(): string {
  return (
    process.env.DEVPROFLOW_INVESTOR_SESSION_SECRET ||
    process.env.DEVPROFLOW_LANDING_OWNER_ACCESS_CODE ||
    ''
  );
}

export function sessionConfigured(): boolean {
  return Boolean(
    secret() &&
      process.env.DEVPROFLOW_TREASURY_API_URL &&
      process.env.DEVPROFLOW_TREASURY_API_KEY,
  );
}

export function issueToken(email: string): string {
  const exp = Date.now() + SESSION_HOURS * 3600_000;
  const body = `${email.toLowerCase()}|${exp}`;
  const sig = createHmac('sha256', secret()).update(body).digest('hex');
  return `${Buffer.from(body).toString('base64url')}.${sig}`;
}

export function readToken(raw: string | undefined): string | null {
  if (!raw) return null;
  const dot = raw.lastIndexOf('.');
  if (dot < 0) return null;
  const bodyB64 = raw.slice(0, dot);
  const sig = raw.slice(dot + 1);
  let body = '';
  try {
    body = Buffer.from(bodyB64, 'base64url').toString('utf8');
  } catch {
    return null;
  }
  const [email, expStr] = body.split('|');
  if (!email || !expStr || Number(expStr) < Date.now()) return null;
  const expect = createHmac('sha256', secret()).update(body).digest('hex');
  const a = new Uint8Array(Buffer.from(sig));
  const b = new Uint8Array(Buffer.from(expect));
  return a.length === b.length && timingSafeEqual(a, b) ? email : null;
}

export function passcodeMatches(salt: string, hash: string, passcode: string): boolean {
  const calc = createHash('sha256').update(`${salt}:${passcode}`).digest('hex');
  const a = new Uint8Array(Buffer.from(calc));
  const b = new Uint8Array(Buffer.from(String(hash)));
  return a.length === b.length && timingSafeEqual(a, b);
}

export interface Participation {
  reference: string;
  product: string;
  productLabel: string;
  amountUsd: string;
  sharePct: number | null;
  status: string;
  createdAt: string;
  payoutPaypalEmail: string;
  hasDashboardPasscode: boolean;
}

/* Raw rows for the investor's own email — includes auth fields; internal use
 * only (login matching). Never serialize this wholesale to the client. */
export async function fetchOwnRaw(paypalEmail: string): Promise<any[]> {
  const base = process.env.DEVPROFLOW_TREASURY_API_URL!.replace(/\/$/, '');
  const key = process.env.DEVPROFLOW_TREASURY_API_KEY!;
  const res = await fetch(`${base}/transactions?provider=paypal&limit=1000`, {
    headers: { 'X-API-Key': key },
    signal: AbortSignal.timeout(8000),
    cache: 'no-store',
  });
  if (!res.ok) return [];
  const data = await res.json();
  const lower = paypalEmail.toLowerCase();
  return (data?.data ?? []).filter(
    (t: any) =>
      t?.metadata?.source === 'devproflow-invest-join' &&
      t?.metadata?.payout_paypal_email?.toLowerCase() === lower,
  );
}

/* Fetches ONLY the given investor's own participations — filtering happens
 * server-side; other investors' data never leaves the ledger boundary. */
export async function fetchOwnParticipations(paypalEmail: string): Promise<Participation[]> {
  const base = process.env.DEVPROFLOW_TREASURY_API_URL!.replace(/\/$/, '');
  const key = process.env.DEVPROFLOW_TREASURY_API_KEY!;
  const res = await fetch(`${base}/transactions?provider=paypal&limit=1000`, {
    headers: { 'X-API-Key': key },
    signal: AbortSignal.timeout(8000),
    cache: 'no-store',
  });
  if (!res.ok) return [];
  const data = await res.json();
  const email = paypalEmail.toLowerCase();
  return (data?.data ?? [])
    .filter(
      (t: any) =>
        t?.metadata?.source === 'devproflow-invest-join' &&
        typeof t?.metadata?.payout_paypal_email === 'string' &&
        t.metadata.payout_paypal_email.toLowerCase() === email,
    )
    .map((t: any) => ({
      reference: t.id,
      product: t.metadata.product ?? '',
      productLabel: t.metadata.product_label ?? t.metadata.product ?? '',
      amountUsd: t.amount,
      sharePct: t.metadata.est_share_pct ?? null,
      status: t.status,
      createdAt: t.created_at,
      payoutPaypalEmail: t.metadata.payout_paypal_email,
      hasDashboardPasscode: Boolean(t.metadata?.auth_hash),
    }));
}
