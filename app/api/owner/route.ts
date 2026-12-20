import { NextResponse } from 'next/server';
import { timingSafeEqual } from 'node:crypto';

export const dynamic = 'force-dynamic';

/*
 * Owner console payload — server-side only, never shipped to the client bundle.
 * Gate: POST { code } matched against DEVPROFLOW_LANDING_OWNER_ACCESS_CODE.
 * If the env var is unset on this deployment the console answers 503.
 * Keep payload at owner-briefing level: statuses, bands, actions.
 * Never place secrets, credentials or infra internals here.
 */

const PAYLOAD = {
  generated_for: 'owner',
  note: 'Portfolio briefing — internal reference, do not redistribute.',
  snapshot: [
    { label: 'Products in portfolio', value: '23' },
    { label: 'Live in production', value: '11' },
    { label: 'Monetization surfaces wired', value: '7' },
    { label: 'Est. portfolio asset-sale band', value: '$60k–170k' },
    { label: 'Realistic 12-month disposal', value: '$25k–60k' },
  ],
  tiers: [
    {
      tier: 'A — Flagship sellable',
      items: [
        { product: 'MarktBit', status: 'live', band: '$10k–25k', note: 'Revenue hook live ($29/mo signal feed)' },
        { product: 'Mosquemu', status: 'live', band: '$8k–20k', note: 'Tagged sale in registry' },
        { product: 'PDF Studio', status: 'live', band: '$8k–15k', note: 'Desktop + 3GB assets, SaaS-adjacent' },
        { product: 'Chrome Extension Factory', status: 'parked', band: '$5k–15k', note: 'Largest LOC; needs live listing first' },
        { product: 'Musicverse', status: 'parked', band: '$5k–15k', note: 'Check third-party music IP before listing' },
        { product: 'NutriGo', status: 'live', band: '$6k–14k', note: 'MBG-program tailwind' },
        { product: 'DriveX Pro', status: 'parked', band: '$4k–10k', note: 'Live it first for full band' },
        { product: 'PayBridge', status: 'live', band: '$4k–10k', note: 'Now a non-custodial comparator' },
        { product: 'AuroraToday', status: 'live', band: '$3k–8k', note: 'Value = content + 835 media assets' },
        { product: 'Goods & Books', status: 'internal-live', band: '$3k–8k', note: 'Has valuation page' },
      ],
    },
    {
      tier: 'B — Mid',
      items: [
        { product: 'SewaGo', status: 'parked', band: '$2k–5k', note: 'Live first' },
        { product: 'LuminaFlix', status: 'internal-live', band: '$2k–4k', note: 'Demo catalog' },
        { product: 'ASEAN Sportainment', status: 'live', band: '$2k–5k', note: 'Has pitchdeck' },
        { product: 'ASEAN Bakery', status: 'live', band: '$1.5k–4k', note: '' },
        { product: 'Webmail', status: 'live', band: '$2k–4k', note: 'Token-gated preview' },
        { product: 'Siteplan Revenue', status: 'live', band: '$2k–5k', note: '' },
        { product: 'ArtistForge', status: 'live', band: '$1.5k–4k', note: 'Checkout activating' },
        { product: 'Calastia', status: 'live', band: '$1.5k–3k', note: '' },
        { product: 'Trader', status: 'live', band: '$1.5k–3k', note: '' },
        { product: 'Aman Cafe', status: 'internal-live', band: '$1k–3k', note: '' },
        { product: 'Urban Pit Stop / Auto Life Diary / Live Speak / AI Marketplace', status: 'parked', band: '$0.8k–2k ea', note: 'Bundle or hold' },
      ],
    },
  ],
  open_share_checklist: [
    'Fix PayBridge copy drift + Live Speak status (done in this deploy)',
    'Verify PDF Studio renders (empty fetch on audit) and Calastia unit counters',
    'Export any revenue proof — even $50 MRR flips method to revenue-multiple',
    'Screenshot dashboards for parked flagships (ext-chrome, drivex, sewago) before listing',
    'Decide instrument mix on /invest/offer responses (equity vs per-product vs rev-share)',
    'Musicverse: resolve third-party IP exposure before any listing',
  ],
  references: [
    'lumina-products-SALE/VALUATION-SHEET.md — baseline bands',
    'CORE/lumina-overmind/lumina-registry.json — canonical product registry',
    'investor persona: personas/investor.ts — public disclosure boundary',
  ],
};

function codeMatches(code: string, expected: string): boolean {
  const a = new Uint8Array(Buffer.from(code, 'utf8'));
  const b = new Uint8Array(Buffer.from(expected, 'utf8'));
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function POST(request: Request) {
  const expected = process.env.DEVPROFLOW_LANDING_OWNER_ACCESS_CODE;
  if (!expected) {
    return NextResponse.json(
      { error: 'Owner console is not configured on this deployment.' },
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

  return NextResponse.json(PAYLOAD);
}
