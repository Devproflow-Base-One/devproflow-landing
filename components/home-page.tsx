'use client';

import { useState, useEffect, useCallback } from 'react';
import LangSwitcher from './lang-switcher';
import type { Dict } from '../lib/dict/en';
import KunangMascot from './kunang-mascot';

/* ── Data ────────────────────────────────────────────── */

const marqueeItems = [
  { name: 'Next.js', icon: 'nextdotjs' },
  { name: 'React', icon: 'react' },
  { name: 'TypeScript', icon: 'typescript' },
  { name: 'Python', icon: 'python' },
  { name: 'Node.js', icon: 'nodedotjs' },
  { name: 'PostgreSQL', icon: 'postgresql' },
  { name: 'Supabase', icon: 'supabase' },
  { name: 'Redis', icon: 'redis' },
  { name: 'Docker', icon: 'docker' },
  { name: 'Tailwind CSS', icon: 'tailwindcss' },
  { name: 'Railway', icon: 'railway' },
  { name: 'Cloudflare', icon: 'cloudflare' },
  { name: 'Polygon', icon: 'polygon' },
  { name: 'Electron', icon: 'electron' },
  { name: 'React Native', icon: 'react' },
  { name: 'Turborepo', icon: 'turbo' },
  { name: 'OAuth', icon: 'openid' },
  { name: 'JWT', icon: 'jsonwebtokens' },
];

const productMeta = [
  {
    icon: 'M3 3v18h18M7 14l4-4 4 4 6-6',
    status: 'Live',
    url: 'https://marktbit.devproflow.com',
    tech: ['Next.js 15', 'Node.js', 'PostgreSQL'],
  },
  {
    icon: 'M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M9 5h6a2 2 0 012 2v10a2 2 0 01-2 2H9a2 2 0 01-2-2V7a2 2 0 012-2z',
    status: '97%',
    url: '/coming-soon?name=Chrome+Extension+Factory',
    tech: ['TypeScript', 'Vite', 'Chrome MV3', 'Playwright'],
  },
  {
    icon: 'M12 2L2 12h3v8h14v-8h3L12 2z',
    status: 'Live',
    url: 'https://mosquemu.devproflow.com',
    tech: ['Next.js 14', 'React Native', 'Supabase'],
  },
  {
    icon: 'M5 11l1.5-4.5h11L19 11M5 11h14v6H5v-6zM7.5 17a1.5 1.5 0 100-3 1.5 1.5 0 000 3zm9 0a1.5 1.5 0 100-3 1.5 1.5 0 000 3z',
    status: '85%',
    url: '/coming-soon?name=DriveX+Pro',
    tech: ['Next.js', 'FastAPI', 'Multi-App'],
  },
  {
    icon: 'M12 14a3 3 0 003-3V5a3 3 0 00-6 0v6a3 3 0 003 3z M19 11a7 7 0 01-14 0M12 18v4',
    status: 'On Hold',
    url: '/coming-soon?name=Live+Speak',
    tech: ['Next.js', 'Electron', 'React Native'],
  },
  {
    icon: 'M6 2v20l6-4 6 4V2H6z',
    status: '20%',
    url: '/coming-soon?name=Auto+Life+Diary',
    tech: ['Python', 'Flask', 'SQLite'],
  },
  {
    icon: 'M12 2a10 10 0 100 20 10 10 0 000-20zM12 6v6l4 2',
    status: 'Live',
    url: 'https://auroratoday.devproflow.com',
    tech: ['Next.js', 'Supabase', 'FastAPI'],
  },
  {
    icon: 'M5 11h14v2H5v-2zM7 13v6h10v-6M9 6h6v3H9V6z',
    status: 'Live',
    url: 'https://asean-bakery.devproflow.com',
    tech: ['Next.js 14', 'Supabase', 'Stripe'],
  },
  {
    icon: 'M12 2a10 10 0 100 20 10 10 0 000-20zM12 6v6l4 2',
    status: 'Live',
    url: 'https://asean-sportainment.devproflow.com',
    tech: ['Next.js', 'FastAPI', 'Supabase'],
  },
  {
    icon: 'M3 10h18M3 14h18M7 6h10v12H7V6z',
    status: 'Live',
    url: 'https://paybridge.devproflow.com',
    tech: ['Next.js', 'Live FX Rates', 'Non-Custodial'],
  },
  {
    icon: 'M3 8l9 6 9-6M3 8v10a2 2 0 002 2h14a2 2 0 002-2V8M3 8a2 2 0 012-2h14a2 2 0 012 2',
    status: 'Live',
    url: 'https://webmail.devproflow.com',
    tech: ['Next.js', 'Postfix', 'Dovecot'],
  },
  {
    icon: 'M12 21s-7-4.35-9.5-8.5C.5 8 3 4.5 6.5 4.5c2 0 3.5 1 5.5 3 2-2 3.5-3 5.5-3C21 4.5 23.5 8 21.5 12.5 19 16.65 12 21 12 21z',
    status: 'Live',
    url: 'https://nutrigo.devproflow.com',
    tech: ['Next.js', 'FastAPI', 'Smart Assistant'],
  },
  {
    icon: 'M3 12l9-9 9 9M5 10v10a1 1 0 001 1h12a1 1 0 001-1V10',
    status: 'Live',
    url: 'https://calastia.devproflow.com',
    tech: ['Next.js', 'i18n ID/EN', 'Smart Chat'],
  },
  {
    icon: 'M12 2l3 7h7l-5.5 4.5L18 21l-6-4-6 4 1.5-7.5L2 9h7z',
    status: 'Live',
    url: 'https://artistforge.devproflow.com',
    tech: ['Smart Automation', 'Booking', 'Polygon'],
  },
  {
    icon: 'M6 4l14 8-14 8V4z',
    status: 'Live',
    url: 'https://luminaflix.devproflow.com',
    tech: ['Next.js', 'Streaming', 'Catalog'],
  },
  {
    icon: 'M7 3h8l4 4v14a1 1 0 01-1 1H7a1 1 0 01-1-1V4a1 1 0 011-1z',
    status: 'Live',
    url: 'https://pdfstudio.devproflow.com',
    tech: ['Next.js', 'PDFium WASM', 'Tauri'],
  },
  {
    icon: 'M5 11l1.5-4.5h11L19 11M5 11h14v6H5v-6zM7.5 17a1.5 1.5 0 100-3 1.5 1.5 0 000 3zm9 0a1.5 1.5 0 100-3 1.5 1.5 0 000 3z',
    status: '75%',
    url: '/coming-soon?name=SewaGo',
    tech: ['Next.js', 'FastAPI', 'Prisma'],
  },
  {
    icon: 'M4 8h13v8a4 4 0 01-4 4H8a4 4 0 01-4-4V8zm13 1h2a2.5 2.5 0 010 5h-2',
    status: '70%',
    url: '/coming-soon?name=Urban+Pit+Stop',
    tech: ['FastAPI', 'Next.js', 'Enterprise'],
  },
  {
    icon: 'M3 3h18v18H3zM9 3v18M3 9h18',
    status: 'Live',
    url: 'https://siteplan-revenue.devproflow.com',
    tech: ['Canvas Editor', 'Excel Engine', 'Geo Overlays'],
  },
  {
    icon: 'M21 8l-9-5-9 5v8l9 5 9-5V8zM3 8l9 5 9-5M12 13v8',
    status: 'Live',
    url: 'https://goodsbooks.devproflow.com',
    tech: ['Stock Ledger', 'POS Sync', 'Forecasting'],
  },
  {
    icon: 'M17 8h1a4 4 0 010 8h-1M3 8h14v7a4 4 0 01-4 4H7a4 4 0 01-4-4V8zM7 2v2M11 2v2M15 2v2',
    status: 'Live',
    url: 'https://aman-cafe.devproflow.com',
    tech: ['Digital Menu', 'QR Ordering', 'Reservations'],
  },
  {
    icon: 'M9 18V5l12-2v13M9 18a3 3 0 11-6 0 3 3 0 016 0zm12-2a3 3 0 11-6 0 3 3 0 016 0z',
    status: '40%',
    url: '/coming-soon?name=Lumina+MusicVerse',
    tech: ['Dual-Engine', 'Prisma', 'Event-Driven'],
  },
  {
    icon: 'M17.5 19a4.5 4.5 0 100-9 6 6 0 00-11.5 1.5A4 4 0 007.5 19h10z',
    status: 'Early',
    url: '/coming-soon?name=Lumina+Caelum',
    tech: ['Next.js 15', 'Multi-App', 'Enterprise'],
  },
];

const techStack = [
  { name: 'Next.js', icon: 'nextdotjs' },
  { name: 'React', icon: 'react' },
  { name: 'TypeScript', icon: 'typescript' },
  { name: 'Tailwind CSS', icon: 'tailwindcss' },
  { name: 'Node.js', icon: 'nodedotjs' },
  { name: 'Python', icon: 'python' },
  { name: 'PostgreSQL', icon: 'postgresql' },
  { name: 'Supabase', icon: 'supabase' },
  { name: 'Cloudflare', icon: 'cloudflare' },
  { name: 'Docker', icon: 'docker' },
  { name: 'Git', icon: 'git' },
];

const capIcons = [
  'M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z',
  'M13 10V3L4 14h7v7l9-11h-7z',
  'M12 2a10 10 0 100 20 10 10 0 000-20zM12 7v5l3 3',
  'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
  'M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z',
  'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z',
];

function ProductIcon({ path, className }: { path: string; className: string }) {
  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d={path} />
    </svg>
  );
}

function Nav({ t }: { t: Dict }) {
  const [open, setOpen] = useState(false);

  const navLinks = [
    { href: '#products', label: t.nav.products },
    { href: '#capabilities', label: t.nav.capabilities },
    { href: '#stack', label: t.nav.stack },
    { href: '/about', label: t.nav.about },
    { href: '/freelance', label: t.nav.services },
    { href: '/invest', label: t.nav.invest },
  ];

  return (
    <nav className="sticky top-0 z-50 border-b border-[#292d30] bg-black/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <a href="/" className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg border border-[#292d30] bg-[#0a0a0c] flex items-center justify-center">
            <span className="text-sm font-bold text-white">D</span>
          </div>
          <span className="text-sm font-bold tracking-tight text-white">DevProFlow</span>
        </a>
        <div className="hidden md:flex items-center gap-8 text-sm text-[#a1a4a5]">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-white transition-colors">
              {l.label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <LangSwitcher />
          <a
            href="/freelance"
            className="hidden sm:inline-flex btn-white-pill text-xs !py-2 !px-4"
          >
            {t.nav.startProject}
          </a>
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden w-9 h-9 rounded-lg border border-[#292d30] bg-[#0a0a0c] flex items-center justify-center"
            aria-label="Toggle menu"
          >
            <svg
              className="w-4 h-4 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth={2}
            >
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>
      {open && (
        <div className="md:hidden border-t border-[#292d30] bg-black/95 backdrop-blur-xl">
          <div className="px-4 py-4 flex flex-col gap-1">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-sm text-[#a1a4a5] hover:text-white py-2.5 px-2 rounded-lg hover:bg-white/5 transition-colors"
              >
                {l.label}
              </a>
            ))}
            <a
              href="/freelance"
              onClick={() => setOpen(false)}
              className="btn-white-pill text-xs text-center mt-2 !py-2.5"
            >
              {t.nav.startProject}
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

function Hero({ t }: { t: Dict }) {
  return (
    <section className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 hero-grid opacity-40" />
      <div className="absolute inset-0 noise-overlay" />
      <div className="absolute inset-0 spotlight-halo opacity-30" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-[#9281f7]/8 blur-[150px] animate-glow-pulse" />
      <div className="hidden lg:block absolute right-[5%] top-1/2 -translate-y-1/2 z-10 animate-fade-in">
        <KunangMascot size={300} bloom />
      </div>
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#292d30] bg-[#0a0a0c]/60 backdrop-blur-sm text-xs text-[#a1a4a5] mb-8 animate-fade-in">
          <span className="inline-block w-2 h-2 rounded-full bg-[#3ad389] animate-pulse" />
          <span className="font-mono-label">ecosystem.live</span>
          <span className="text-[#464a4d]">·</span>
          <span>{t.home.badge}</span>
        </div>
        <h1 className="text-5xl sm:text-7xl lg:text-8xl font-serif-display tracking-tight mb-6 animate-fade-up text-[#fcfdff]">
          {t.home.h1a}
          <br />
          <span className="text-iris">{t.home.h1b}</span>
        </h1>
        <p
          className="text-base sm:text-xl text-[#a1a4a5] max-w-2xl mx-auto leading-relaxed mb-10 animate-fade-up"
          style={{ animationDelay: '0.1s' }}
        >
          {t.home.sub}
        </p>
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up"
          style={{ animationDelay: '0.2s' }}
        >
          <a href="#products" className="btn-white-pill inline-flex items-center gap-2">
            {t.home.ctaExplore}
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
          <a href="/about" className="btn-ghost inline-flex items-center gap-2">
            {t.home.ctaAbout}
          </a>
        </div>
        <div
          className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-16 max-w-3xl mx-auto animate-fade-up"
          style={{ animationDelay: '0.3s' }}
        >
          {t.home.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center text-center">
              <div className="text-3xl sm:text-4xl font-bold text-white leading-none">
                {stat.value}
              </div>
              <div className="text-sm text-[#a1a4a5] mt-2 leading-tight min-h-[2.5rem] flex items-start justify-center">
                {stat.label}
              </div>
              <div className="text-xs text-[#464a4d] mt-1 font-mono-label leading-snug">
                {stat.sub}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
        <svg
          className="w-5 h-5 text-[#464a4d]"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}

function PulseStrip({ t }: { t: Dict }) {
  const pulse = [
    { label: t.home.pulse.live, value: 15, color: 'bg-[#3ad389]' },
    { label: t.home.pulse.build, value: 7, color: 'bg-[#ffca16]' },
    { label: t.home.pulse.hold, value: 1, color: 'bg-[#6e727a]' },
  ];
  return (
    <section className="relative border-b border-[#292d30] bg-[#050506]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-10">
        <div className="flex items-center gap-2 font-mono-label text-[11px] uppercase tracking-[0.2em] text-[#464a4d]">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#3ad389] animate-pulse" />
          {t.home.pulse.title}
        </div>
        <div className="flex items-center gap-6 sm:gap-10">
          {pulse.map((p) => (
            <div key={p.label} className="flex items-center gap-2.5">
              <span className={`inline-block w-2 h-2 rounded-full ${p.color}`} />
              <span className="text-lg font-semibold text-white">{p.value}</span>
              <span className="text-xs text-[#6e727a]">{p.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Marquee({ t }: { t: Dict }) {
  return (
    <section className="relative py-10 border-y border-[#292d30] overflow-hidden">
      <div className="text-center text-xs text-[#464a4d] mb-6 font-mono-label uppercase tracking-widest">
        {t.home.marquee}
      </div>
      <div className="flex overflow-hidden">
        <div className="flex animate-marquee gap-12 whitespace-nowrap">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <div
              key={i}
              className="flex items-center gap-2 text-sm font-medium text-[#6e727a] hover:text-[#9281f7] transition-colors cursor-default"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/icons/${item.icon}.svg`}
                alt={item.name}
                className="w-5 h-5 flex-shrink-0"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CoverflowCarousel({ t }: { t: Dict }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const items = t.home.products.items;
  const total = items.length;

  const next = useCallback(() => setActiveIndex((i) => (i + 1) % total), [total]);
  const prev = useCallback(() => setActiveIndex((i) => (i - 1 + total) % total), [total]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [prev, next]);

  return (
    <section id="products" className="relative py-24 scroll-mt-16 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] spotlight-halo opacity-20" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#292d30] bg-[#0a0a0c] text-xs text-[#a1a4a5] mb-4">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#9281f7]" />
            <span className="font-mono-label">{t.home.products.chip}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif-display tracking-tight mb-4 text-[#fcfdff]">
            {t.home.products.h2a} <span className="text-iris">{t.home.products.h2b}</span>
          </h2>
          <p className="text-[#a1a4a5] text-sm sm:text-base max-w-2xl mx-auto">
            {t.home.products.sub}
          </p>
        </div>

        <div
          className="relative w-full h-[500px] flex items-center justify-center"
          style={{ perspective: '1200px' }}
        >
          {/* Click zones for rotation */}
          <button
            onClick={prev}
            className="absolute left-0 top-0 bottom-0 w-1/3 z-30 cursor-pointer focus:outline-none group"
            aria-label={t.home.products.prev}
          >
            <div className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full border border-[#292d30] bg-[#0a0a0c]/80 backdrop-blur-sm flex items-center justify-center opacity-50 group-hover:opacity-100 transition-opacity">
              <svg
                className="w-5 h-5 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </div>
          </button>
          <button
            onClick={next}
            className="absolute right-0 top-0 bottom-0 w-1/3 z-30 cursor-pointer focus:outline-none group"
            aria-label={t.home.products.next}
          >
            <div className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full border border-[#292d30] bg-[#0a0a0c]/80 backdrop-blur-sm flex items-center justify-center opacity-50 group-hover:opacity-100 transition-opacity">
              <svg
                className="w-5 h-5 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </button>

          {items.map((product, i) => {
            const meta = productMeta[i];
            let offset = i - activeIndex;
            if (offset > total / 2) offset -= total;
            if (offset < -total / 2) offset += total;

            const absOffset = Math.abs(offset);
            const isActive = offset === 0;
            const isAdjacent = absOffset === 1;
            const isFar = absOffset > 1;

            const translateX = offset * 200;
            const scale = isActive ? 1 : isAdjacent ? 0.82 : 0.6;
            const rotateY = offset * -30;
            const zIndex = 30 - absOffset;
            const opacity = isFar ? 0.25 : isAdjacent ? 0.5 : 1;

            return (
              <div
                key={product.name}
                className="absolute transition-all duration-500 ease-out"
                onClick={isAdjacent ? (offset > 0 ? next : prev) : undefined}
                style={{
                  transform: `translateX(${translateX}px) scale(${scale}) rotateY(${rotateY}deg)`,
                  zIndex,
                  opacity,
                  pointerEvents: isActive || isAdjacent ? 'auto' : 'none',
                  transformStyle: 'preserve-3d',
                }}
              >
                <a
                  href={isActive && meta.url !== '#' ? meta.url : undefined}
                  target={isActive && meta.url !== '#' ? '_blank' : undefined}
                  rel={isActive && meta.url !== '#' ? 'noopener noreferrer' : undefined}
                  className={`block w-[340px] h-[420px] rounded-2xl p-6 transition-all duration-300 ${isActive ? 'frosted-card-active' : 'frosted-card'}`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center justify-center w-10 h-10 rounded-lg border border-[#292d30] bg-[#101012]">
                      <ProductIcon path={meta.icon} className="w-5 h-5 text-white" />
                    </div>
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded font-mono-label ${meta.status === 'Live' || meta.status === 'Production' || meta.status === '100%' ? 'bg-[#3ad389]/10 text-[#3ad389] border border-[#3ad389]/20' : 'bg-[#ffca16]/10 text-[#ffca16] border border-[#ffca16]/20'}`}
                    >
                      {meta.status}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-white mb-1">{product.name}</h3>
                  <p className="text-sm text-iris mb-3">{product.tagline}</p>
                  <p className="text-sm text-[#a1a4a5] leading-relaxed mb-4 line-clamp-4">
                    {product.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {meta.tech.map((tech) => (
                      <span
                        key={tech}
                        className="text-[10px] px-2 py-0.5 rounded bg-white/5 border border-[#292d30] text-[#a1a4a5]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {meta.status.endsWith('%') && (
                    <div className="mb-2">
                      <div className="flex items-center justify-between text-[10px] font-mono-label text-[#6e727a] mb-1.5">
                        <span>{t.home.products.progress}</span>
                        <span>{meta.status}</span>
                      </div>
                      <div className="h-1 rounded-full bg-[#1a1d20] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#9281f7] to-[#3ad389] transition-all duration-700"
                          style={{ width: meta.status }}
                        />
                      </div>
                    </div>
                  )}

                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="flex items-center gap-1 text-xs text-iris">
                      <span>{isActive ? t.home.products.visit : '—'}</span>
                      {isActive && (
                        <svg
                          className="w-3 h-3"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          strokeWidth={2}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M14 5l7 7m0 0l-7 7m7-7H3"
                          />
                        </svg>
                      )}
                    </div>
                  </div>
                </a>
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-center gap-2 mt-8">
          {items.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className={`h-2 rounded-full transition-all duration-300 ${i === activeIndex ? 'w-6 bg-iris' : 'w-2 bg-[#292d30] hover:bg-[#3a3f44]'}`}
              aria-label={`Go to product ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function Capabilities({ t }: { t: Dict }) {
  return (
    <section id="capabilities" className="relative py-24 scroll-mt-16 border-y border-[#292d30]">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#292d30] bg-[#0a0a0c] text-xs text-[#a1a4a5] mb-4">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#9281f7]" />
            {t.home.capabilities.chip}
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif-display tracking-tight mb-4 text-[#fcfdff]">
            {t.home.capabilities.h2a} <span className="text-iris">{t.home.capabilities.h2b}</span>
          </h2>
          <p className="text-[#a1a4a5] text-sm sm:text-base max-w-2xl mx-auto">
            {t.home.capabilities.sub}
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {t.home.capabilities.items.map((cap, i) => (
            <div
              key={cap.title}
              className="group p-6 animate-fade-up"
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-white/5 border border-[#292d30] mb-4">
                <ProductIcon path={capIcons[i]} className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-base font-semibold text-white mb-2">{cap.title}</h3>
              <p className="text-sm text-[#a1a4a5] leading-relaxed">{cap.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServicesBand({ t }: { t: Dict }) {
  return (
    <section className="relative py-20 border-b border-[#292d30]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="rounded-2xl border border-[#292d30] bg-gradient-to-br from-[#0a0a0c] to-[#101014] p-10 sm:p-14 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <div className="font-mono-label text-[11px] text-iris uppercase tracking-[0.2em] mb-3">
              {t.home.services.chip}
            </div>
            <h3 className="text-2xl sm:text-4xl font-serif-display tracking-tight text-[#fcfdff] mb-3">
              {t.home.services.h3a} <span className="text-iris">{t.home.services.h3b}</span>
            </h3>
            <p className="text-sm sm:text-base text-[#a1a4a5] leading-relaxed">
              {t.home.services.sub}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row lg:flex-col gap-3 flex-shrink-0">
            <a href="/freelance" className="btn-white-pill inline-flex items-center gap-2">
              {t.home.services.cta}
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
            <a
              href="mailto:hello@devproflow.com?subject=Engineering%20engagement"
              className="btn-ghost inline-flex items-center justify-center text-xs"
            >
              hello@devproflow.com
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function TechStack({ t }: { t: Dict }) {
  return (
    <section id="stack" className="relative py-24 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#292d30] bg-[#0a0a0c] text-xs text-[#a1a4a5] mb-4">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#9281f7]" />
            {t.home.stack.chip}
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif-display tracking-tight mb-4 text-[#fcfdff]">
            {t.home.stack.h2a} <span className="text-iris">{t.home.stack.h2b}</span>
          </h2>
          <p className="text-[#a1a4a5] text-sm sm:text-base max-w-2xl mx-auto">
            {t.home.stack.sub}
          </p>
        </div>
        <div className="grid grid-cols-6 gap-12 max-w-6xl mx-auto">
          {techStack.map((item, i) => (
            <div
              key={item.name}
              className="flex flex-col items-center gap-2 animate-fade-up"
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/icons/${item.icon}.svg`}
                alt={item.name}
                className="w-14 h-14 flex-shrink-0"
                loading="lazy"
              />
              <span className="text-xs text-[#6e727a]">{item.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ({ t }: { t: Dict }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="relative py-24 scroll-mt-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#292d30] bg-[#0a0a0c] text-xs text-[#a1a4a5] mb-4">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#9281f7]" />
            <span className="font-mono-label">{t.home.faq.chip}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif-display tracking-tight mb-4 text-[#fcfdff]">
            {t.home.faq.h2a} <span className="text-iris">{t.home.faq.h2b}</span>
          </h2>
          <p className="text-[#a1a4a5] text-sm sm:text-base max-w-2xl mx-auto">
            {t.home.faq.sub}
          </p>
        </div>
        <div className="space-y-3">
          {t.home.faq.items.map((faq, i) => (
            <div
              key={i}
              className="rounded-lg border border-[#292d30] bg-[#0a0a0c] overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left hover:bg-[#101012] transition-colors"
              >
                <span className="text-sm font-semibold text-white pr-4">{faq.q}</span>
                <svg
                  className={`w-5 h-5 text-[#6e727a] flex-shrink-0 transition-transform duration-300 ${openIndex === i ? 'rotate-180' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${openIndex === i ? 'max-h-96' : 'max-h-0'}`}
              >
                <p className="px-5 pb-5 text-sm text-[#a1a4a5] leading-relaxed">{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA({ t }: { t: Dict }) {
  return (
    <section className="relative py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="rounded-lg border border-[#292d30] bg-[#0a0a0c] p-10 sm:p-16 text-center">
          <h2 className="text-3xl sm:text-5xl font-serif-display tracking-tight mb-4 text-[#fcfdff]">
            {t.home.cta.h2a} <span className="text-iris">{t.home.cta.h2b}</span>
          </h2>
          <p className="text-[#a1a4a5] text-sm sm:text-base max-w-xl mx-auto mb-8">
            {t.home.cta.sub}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="/products" className="btn-white-pill inline-flex items-center gap-2">
              {t.home.cta.btn1}
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
            <a href="/about" className="btn-ghost inline-flex items-center gap-2">
              {t.home.cta.btn2}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer({ t }: { t: Dict }) {
  const cols = [
    {
      title: t.footer.colEcosystem,
      links: [
        { label: t.footer.allProducts, href: '/products' },
        { label: t.footer.livePlatforms, href: '/#products' },
        { label: t.footer.capabilities, href: '/#capabilities' },
      ],
    },
    {
      title: t.footer.colStudio,
      links: [
        { label: t.footer.engServices, href: '/freelance' },
        { label: t.footer.startProject, href: 'mailto:hello@devproflow.com?subject=Project%20inquiry' },
        { label: t.footer.aboutLumina, href: '/about' },
      ],
    },
    {
      title: t.footer.colInvest,
      links: [
        { label: t.footer.investorRel, href: '/invest' },
        { label: t.footer.revenueModel, href: '/invest/model' },
        { label: t.footer.openShare, href: '/invest/offer' },
      ],
    },
    {
      title: t.footer.colLegal,
      links: [
        { label: t.footer.privacy, href: '/privacy' },
        { label: t.footer.dataDeletion, href: '/delete-data' },
        { label: t.footer.contact, href: 'mailto:hello@devproflow.com' },
      ],
    },
  ];
  return (
    <footer className="relative border-t border-[#292d30] pt-14 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 mb-12">
          <div className="col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg border border-[#292d30] bg-[#0a0a0c] flex items-center justify-center">
                <span className="text-sm font-bold text-white">D</span>
              </div>
              <div>
                <div className="text-sm font-bold text-white">DevProFlow</div>
                <div className="text-xs text-[#6e727a]">Lumina Ecosystem</div>
              </div>
            </div>
            <p className="text-xs text-[#6e727a] leading-relaxed max-w-xs">
              {t.footer.tagline}
            </p>
          </div>
          {cols.map((c) => (
            <div key={c.title}>
              <div className="font-mono-label text-[10px] uppercase tracking-[0.2em] text-[#464a4d] mb-4">
                {c.title}
              </div>
              <ul className="space-y-2.5">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="text-xs text-[#6e727a] hover:text-white transition-colors"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-[#1a1d20] pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-xs text-[#464a4d]">{t.footer.copyright}</div>
          <div className="flex items-center gap-2 text-[10px] font-mono-label text-[#464a4d]">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#3ad389]" />
            {t.footer.operational}
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function HomePage({ t }: { t: Dict }) {
  return (
    <main className="min-h-screen bg-black text-white">
      <Nav t={t} />
      <Hero t={t} />
      <PulseStrip t={t} />
      <Marquee t={t} />
      <CoverflowCarousel t={t} />
      <Capabilities t={t} />
      <ServicesBand t={t} />
      <TechStack t={t} />
      <FAQ t={t} />
      <CTA t={t} />
      <Footer t={t} />
    </main>
  );
}
