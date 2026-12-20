import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

/*
 * Outbound link for participants who need a PayPal account first.
 * If the owner has a PayPal invite/referral URL, set
 * DEVPROFLOW_PAYPAL_REFERRAL_URL and every click goes through it —
 * swappable without a rebuild, and clicks are countable in logs.
 */
export function GET() {
  const target =
    process.env.DEVPROFLOW_PAYPAL_REFERRAL_URL ||
    'https://www.paypal.com/welcome/signup';
  return NextResponse.redirect(target, { status: 302 });
}
