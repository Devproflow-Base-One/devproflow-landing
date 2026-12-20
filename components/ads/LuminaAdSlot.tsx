'use client';

import { createElement } from 'react';
import { usePathname } from 'next/navigation';

// Routes where ads must never render (checkout, auth, legal, admin surfaces).
const AD_FREE = [
  '/login', '/register', '/auth', '/checkout', '/billing', '/payment',
  '/pay', '/admin', '/portal', '/privacy', '/terms', '/offline',
];

/**
 * Lumina central-adstack slot — renders the <lumina-ad> web component
 * (public/lumina-ads-client.global.js) which decides via /api/lumina-ads/*.
 * UX: centred, capped width, small "Advertisement" caption, and the whole
 * wrapper hides when the SDK collapses on no-fill (no stray empty blocks).
 */
export default function LuminaAdSlot({
  product,
  placement,
  reserve = 0,
  className,
}: {
  product: string;
  placement: string;
  reserve?: number;
  className?: string;
}) {
  const pathname = usePathname() || '/';
  const path = pathname.replace(/^\/[a-z]{2}(?=\/|$)/, '') || '/';
  if (AD_FREE.some((r) => path === r || path.startsWith(r + '/'))) return null;

  return createElement(
    'div',
    {
      className: `lumina-ad-slot${className ? ` ${className}` : ''}`,
      'data-ad-zone': placement,
      style: {
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '12px 8px',
      },
    },
    createElement(
      'style',
      null,
      '.lumina-ad-slot:has(lumina-ad[data-lumina-ads-collapsed="1"]){display:none!important}',
    ),
    createElement(
      'span',
      {
        'aria-hidden': 'true',
        style: {
          fontSize: '10px',
          lineHeight: '12px',
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          opacity: 0.4,
          marginBottom: '4px',
        },
      },
      'Advertisement',
    ),
    createElement('lumina-ad', {
      product,
      placement,
      fallback: 'house',
      ...(reserve ? { reserve: String(reserve) } : {}),
      style: { display: 'block', width: '100%', maxWidth: '1200px', margin: '0 auto' },
    }),
  );
}
