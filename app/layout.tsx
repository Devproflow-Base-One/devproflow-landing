import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Inter, JetBrains_Mono, Playfair_Display } from 'next/font/google';
import Script from 'next/script';
import './globals.css';
import LandscapeLock from '../components/landscape-lock';
import LuminaAdSlot from '../components/ads/LuminaAdSlot';
import { getLang } from '../lib/i18n';
import { ECOSYSTEM_STATS, EXTENSION_PIPELINE_CONCEPT_LABEL } from '../lib/products';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-playfair-display',
  display: 'swap',
});

const siteUrl = 'https://devproflow.com';
const siteDescription = `Pure-black SaaS studio — ${ECOSYSTEM_STATS.totalProducts} products using shared platform foundations, ${ECOSYSTEM_STATS.publicLive} publicly live surfaces, ${EXTENSION_PIPELINE_CONCEPT_LABEL} extension pipeline.`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'DevProFlow · Lumina Ecosystem',
  icons: {
    icon: '/icon.svg',
    apple: '/icon-256.png',
    shortcut: '/favicon.svg',
  },
  description: siteDescription,
  keywords: [
    'DevProFlow',
    'Lumina',
    'Resend style',
    'SaaS',
    'automation studio',
    'Next.js',
    'Tailwind',
    'Chrome extensions',
  ],
  authors: [{ name: 'Lumina Labs' }],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'DevProFlow · Lumina Ecosystem',
    description:
      'Lumina Labs builds commercial products using shared platform foundations — pure black, iris violet, zero fluff.',
    type: 'website',
    url: siteUrl,
    siteName: 'DevProFlow',
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 630,
        alt: 'DevProFlow — Built to lead. Born for scale.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DevProFlow · Lumina Ecosystem',
    description: siteDescription,
    images: ['/og.png'],
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${siteUrl}/#org`,
      name: 'Lumina Labs',
      url: siteUrl,
      logo: `${siteUrl}/icon-256.png`,
      email: 'hello@devproflow.com',
    },
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#site`,
      name: 'DevProFlow',
      url: siteUrl,
      publisher: { '@id': `${siteUrl}/#org` },
    },
  ],
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const lang = await getLang();
  return (
    <html
      lang={lang === 'zh' ? 'zh-CN' : lang}
      className={`scroll-smooth ${inter.variable} ${jetbrainsMono.variable} ${playfairDisplay.variable}`}
    >
      <head>
        <meta name="6a97888e-site-verification" content="90d582bd32f6f40c996223253db445f6" />
        <script
          data-cfasync="false"
          src="https://cmp.gatekeeperconsent.com/min.js"
        ></script>
        <script
          data-cfasync="false"
          src="https://the.gatekeeperconsent.com/cmp.min.js"
        ></script>
        <script async src="//www.ezojs.com/ezoic/sa.min.js"></script>
        <script
          dangerouslySetInnerHTML={{
            __html:
              'window.ezstandalone = window.ezstandalone || {}; ezstandalone.cmd = ezstandalone.cmd || [];',
          }}
        />
        <script src="//ezoicanalytics.com/analytics.js"></script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased">
        <Script src="/lumina-cmp.js" strategy="lazyOnload" />
        <Script src="/lumina-ads-client.global.js" strategy="lazyOnload" />
        <Script src="/kunang/three.min.js" strategy="lazyOnload" />
        <Script src="/kunang/kunang-embed-bundle.js" strategy="lazyOnload" />
        {children}
        <LandscapeLock />
        <LuminaAdSlot product="apex" placement="footer" reserve={250} />
      </body>
    </html>
  );
}
