import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Inter, JetBrains_Mono, Playfair_Display } from 'next/font/google';
import './globals.css';
import LandscapeLock from '../components/landscape-lock';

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
const siteDescription =
  'Pure-black SaaS studio — 18 products on one hardened core, 10 live in production, 300+ Chrome extensions.';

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
      'Lumina Labs builds commercial products on a shared automation spine — pure black, iris violet, zero fluff.',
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
    {
      '@type': 'ItemList',
      name: 'DevProFlow Product Ecosystem',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Lumina MarktBit', url: 'https://marktbit.devproflow.com' },
        { '@type': 'ListItem', position: 2, name: 'Mosquemu', url: 'https://mosquemu.devproflow.com' },
        { '@type': 'ListItem', position: 3, name: 'PayBridge', url: 'https://paybridge.devproflow.com' },
        { '@type': 'ListItem', position: 4, name: 'AuroraToday', url: 'https://auroratoday.devproflow.com' },
        { '@type': 'ListItem', position: 5, name: 'ASEAN Bakery', url: 'https://asean-bakery.devproflow.com' },
        { '@type': 'ListItem', position: 6, name: 'ASEAN Sportainment', url: 'https://asean-sportainment.devproflow.com' },
        { '@type': 'ListItem', position: 7, name: 'Lumina Webmail', url: 'https://webmail.devproflow.com' },
        { '@type': 'ListItem', position: 8, name: 'Lumina NutriGo', url: 'https://nutrigo.devproflow.com' },
        { '@type': 'ListItem', position: 9, name: 'The Calastia Terrace', url: 'https://calastia.devproflow.com' },
        { '@type': 'ListItem', position: 10, name: 'ArtistForge', url: 'https://artistforge.devproflow.com' },
        { '@type': 'ListItem', position: 11, name: 'LuminaFlix', url: 'https://luminaflix.devproflow.com' },
      ],
    },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`scroll-smooth ${inter.variable} ${jetbrainsMono.variable} ${playfairDisplay.variable}`}
    >
      <head>
        <meta name="6a97888e-site-verification" content="90d582bd32f6f40c996223253db445f6" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased">{children}
        <LandscapeLock />
      </body>
    </html>
  );
}
