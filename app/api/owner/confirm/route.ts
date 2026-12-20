import { NextResponse } from 'next/server';
import { timingSafeEqual } from 'node:crypto';
import nodemailer from 'nodemailer';

export const dynamic = 'force-dynamic';

/*
 * Confirm a participation payment (owner-only).
 *
 *   POST { code, reference }
 *
 * Flow: verify the join tx is pending → settle it COMPLETED in the ledger →
 * generate the written-confirmation contract (terms snapshot + paid amount +
 * share %) → email it to the investor's contact address.
 *
 * Idempotent: an already-completed tx skips the settle step and just
 * (re)generates/(re)sends the confirmation.
 *
 * Email: lumina-webmail SMTP submission (self-hosted Postfix :587) —
 * needs DEVPROFLOW_SMTP_HOST/PORT/USER/PASS + DEVPROFLOW_MAIL_FROM.
 * When mail is not configured the route still confirms the payment and returns
 * the contract HTML so it can be delivered manually (fail-loud, not silent).
 */

function codeMatches(code: string, expected: string): boolean {
  const a = new Uint8Array(Buffer.from(code, 'utf8'));
  const b = new Uint8Array(Buffer.from(expected, 'utf8'));
  return a.length === b.length && timingSafeEqual(a, b);
}

function esc(s: unknown): string {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function contractHtml(tx: any): string {
  const m = tx.metadata ?? {};
  const rows: [string, string][] = [
    ['Participant', m.investor_name],
    ['Product', m.product_label ?? m.product],
    ['Amount received', `$${tx.amount} USD`],
    ['Estimated revenue share', m.est_share_pct != null ? `${m.est_share_pct}% of that product's NET revenue` : '—'],
    ['Participation reference', tx.id],
    ['Payout rail', `PayPal → ${m.payout_paypal_email}`],
    ['Terms version', m.terms_version ?? '2026-10'],
    ['Confirmation issued', new Date().toISOString().slice(0, 10)],
  ];
  const detailRows = rows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 12px 6px 0;color:#888;font-size:13px;vertical-align:top;white-space:nowrap">${esc(k)}</td>` +
        `<td style="padding:6px 0;font-size:13px;color:#111;font-weight:600">${esc(v)}</td></tr>`,
    )
    .join('');

  return `<!doctype html><html><body style="margin:0;padding:24px;background:#f6f6f7;font-family:Georgia,serif">
  <div style="max-width:640px;margin:0 auto;background:#fff;border:1px solid #e4e4e7;border-radius:10px;padding:32px">
    <div style="font-size:11px;letter-spacing:.18em;text-transform:uppercase;color:#9281f7;font-family:monospace">DevProFlow · open-share participation</div>
    <h1 style="font-size:22px;margin:12px 0 4px;color:#111">Written confirmation of participation</h1>
    <p style="font-size:13px;color:#555;margin:0 0 20px">Issued after payment confirmation. This document, together with the participation terms below, is the operative record of your allocation.</p>
    <table style="border-collapse:collapse;width:100%;border-top:1px solid #eee;border-bottom:1px solid #eee;padding:8px 0">${detailRows}</table>
    <h2 style="font-size:13px;letter-spacing:.12em;text-transform:uppercase;color:#666;margin:24px 0 8px">Governing terms (summary)</h2>
    <ul style="font-size:12.5px;color:#333;line-height:1.65;padding-left:18px;margin:0">
      <li>One-time contribution; a product pool is capped at <b>30% total</b> and closes to new participants when fully allocated.</li>
      <li>Shares are calculated on <b>NET revenue</b> of the selected product only — gross minus platform and product-specific costs. No product subsidizes another.</li>
      <li>The pool covers every revenue line opened or recommended under that product later — expansions join the same pool with no additional buy-in.</li>
      <li>Each product runs its own proving clock; distributions begin month 8 at the earliest after its launch-ready declaration. Profit and loss are shared; there is no guaranteed return and no principal repayment.</li>
      <li>The owner may buy back or terminate participation at its discretion under the published terms; fraud is never waived.</li>
    </ul>
    <p style="font-size:12px;color:#666;margin:16px 0 0">Full terms (governing): <a href="https://devproflow.com/invest/terms" style="color:#9281f7">devproflow.com/invest/terms</a></p>
    <p style="font-size:12px;color:#666;margin:24px 0 0;border-top:1px solid #eee;padding-top:16px">Issued by DevProFlow — US-based product studio, production infrastructure hosted in France (EU). Keep the participation reference for your dashboard and future correspondence.</p>
  </div>
</body></html>`;
}

export async function POST(request: Request) {
  const expected = process.env.DEVPROFLOW_LANDING_OWNER_ACCESS_CODE;
  const base = process.env.DEVPROFLOW_TREASURY_API_URL?.replace(/\/$/, '');
  const key = process.env.DEVPROFLOW_TREASURY_API_KEY;
  if (!expected || !base || !key) {
    return NextResponse.json(
      { error: 'Confirm flow is not configured on this deployment.' },
      { status: 503 },
    );
  }

  let code = '';
  let reference = '';
  try {
    const body = await request.json();
    code = typeof body?.code === 'string' ? body.code : '';
    reference = typeof body?.reference === 'string' ? body.reference.trim() : '';
  } catch {
    // fall through
  }
  if (!code || !codeMatches(code, expected)) {
    await new Promise((r) => setTimeout(r, 800));
    return NextResponse.json({ error: 'Invalid access code.' }, { status: 401 });
  }
  if (!reference) {
    return NextResponse.json({ error: 'A participation reference is required.' }, { status: 400 });
  }

  const headers = { 'Content-Type': 'application/json', 'X-API-Key': key };
  try {
    // Locate the join transaction.
    const listRes = await fetch(`${base}/transactions?provider=paypal&limit=1000`, {
      headers: { 'X-API-Key': key },
      signal: AbortSignal.timeout(8000),
      cache: 'no-store',
    });
    if (!listRes.ok) {
      return NextResponse.json({ error: 'Ledger unavailable — try again later.' }, { status: 502 });
    }
    const listData = await listRes.json();
    const tx = (listData?.data ?? []).find(
      (t: any) => t?.id === reference && t?.metadata?.source === 'devproflow-invest-join',
    );
    if (!tx) {
      return NextResponse.json({ error: 'Participation reference not found.' }, { status: 404 });
    }

    // Settle: pending → completed (already-settled rows skip this step).
    if (tx.status === 'pending') {
      const settleRes = await fetch(`${base}/transactions/${reference}/settle`, {
        method: 'POST',
        headers,
        body: JSON.stringify({ status: 'completed' }),
        signal: AbortSignal.timeout(8000),
      });
      if (!settleRes.ok) {
        return NextResponse.json({ error: 'Ledger settle failed — try again later.' }, { status: 502 });
      }
      tx.status = 'completed';
    }

    const html = contractHtml(tx);
    const contact = String(tx.metadata?.contact_email ?? '');
    const smtpHost = process.env.DEVPROFLOW_SMTP_HOST;
    const smtpUser = process.env.DEVPROFLOW_SMTP_USER;
    const smtpPass = process.env.DEVPROFLOW_SMTP_PASS;
    const from = process.env.DEVPROFLOW_MAIL_FROM || `DevProFlow <${smtpUser || 'invest@devproflow.com'}>`;

    let emailed = false;
    let mailError = '';
    if (smtpHost && smtpUser && smtpPass && contact) {
      try {
        const transport = nodemailer.createTransport({
          host: smtpHost,
          port: Number(process.env.DEVPROFLOW_SMTP_PORT || '587'),
          secure: false,
          auth: { user: smtpUser, pass: smtpPass },
          connectionTimeout: 10000,
        });
        await transport.sendMail({
          from,
          to: contact,
          subject: `DevProFlow — written confirmation · ${tx.metadata?.product_label ?? tx.metadata?.product ?? 'participation'}`,
          html,
        });
        emailed = true;
      } catch (e) {
        mailError = `SMTP send failed — ${e instanceof Error ? e.message : 'unknown'}`;
      }
    } else {
      mailError = 'SMTP not configured (DEVPROFLOW_SMTP_*) — contract returned for manual delivery';
    }

    return NextResponse.json({
      ok: true,
      reference,
      status: tx.status,
      emailed,
      mailError,
      contract: emailed ? undefined : html,
    });
  } catch {
    return NextResponse.json({ error: 'Could not reach the ledger — try again later.' }, { status: 502 });
  }
}
