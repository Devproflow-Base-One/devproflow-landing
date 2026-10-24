'use client';

import { useState, useEffect, useCallback } from 'react';

/* ── Data ────────────────────────────────────────────── */

const stats = [
  { value: '18', label: 'Products in Ecosystem', sub: 'One shared core' },
  { value: '11', label: 'Live in Production', sub: 'Serving real users today' },
  { value: '300+', label: 'Browser Extensions', sub: '8 categories, production-ready' },
  { value: '24/7', label: 'Automated Operations', sub: 'Self-healing infrastructure' },
];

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

const products = [
  {
    name: 'MarktBit',
    tagline: 'Crypto + Stocks Signals',
    description:
      'Hybrid signal dashboard with smart analysis. Real-time crypto + global stock signals.',
    icon: 'M3 3v18h18M7 14l4-4 4 4 6-6',
    status: 'Live',
    url: 'https://marktbit.devproflow.com',
    tech: ['Next.js 15', 'Node.js', 'PostgreSQL'],
  },
  {
    name: 'Chrome Extension Factory',
    tagline: '300+ extensions, 8 categories',
    description:
      'Mass production system for Chrome extensions. Academic, productivity, writing, PDF, video, learning.',
    icon: 'M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M9 5h6a2 2 0 012 2v10a2 2 0 01-2 2H9a2 2 0 01-2-2V7a2 2 0 012-2z',
    status: '97%',
    url: '/coming-soon?name=Chrome+Extension+Factory',
    tech: ['TypeScript', 'Vite', 'Chrome MV3', 'Playwright'],
  },
  {
    name: 'Mosquemu',
    tagline: 'Digital Mosque Management',
    description:
      'Complete mosque management with 14 languages, secure payments, and role-based access. Web + mobile.',
    icon: 'M12 2L2 12h3v8h14v-8h3L12 2z',
    status: 'Live',
    url: 'https://mosquemu.devproflow.com',
    tech: ['Next.js 14', 'React Native', 'Supabase'],
  },
  {
    name: 'DriveX Pro',
    tagline: 'Automotive Platform',
    description:
      'Enterprise automotive ecosystem — B2C marketplace, B2B fleet management, autocare service and marketing engine.',
    icon: 'M5 11l1.5-4.5h11L19 11M5 11h14v6H5v-6zM7.5 17a1.5 1.5 0 100-3 1.5 1.5 0 000 3zm9 0a1.5 1.5 0 100-3 1.5 1.5 0 000 3z',
    status: '85%',
    url: '/coming-soon?name=DriveX+Pro',
    tech: ['Next.js', 'FastAPI', 'Multi-App'],
  },
  {
    name: 'Live Speak',
    tagline: 'Voice & Streaming Platform',
    description:
      'Voice cloning and low-latency streaming. Chrome extension + Desktop + Mobile. Real-time synthesis.',
    icon: 'M12 14a3 3 0 003-3V5a3 3 0 00-6 0v6a3 3 0 003 3z M19 11a7 7 0 01-14 0M12 18v4',
    status: 'On Hold',
    url: '/coming-soon?name=Live+Speak',
    tech: ['Next.js', 'Electron', 'React Native'],
  },
  {
    name: 'Auto Life Diary',
    tagline: 'Smart Life Diary',
    description:
      'Automated life logging app. Smart journaling with context awareness and pattern recognition.',
    icon: 'M6 2v20l6-4 6 4V2H6z',
    status: '20%',
    url: '/coming-soon?name=Auto+Life+Diary',
    tech: ['Python', 'Flask', 'SQLite'],
  },
  {
    name: 'AuroraToday',
    tagline: 'Bilingual Local Digital Platform',
    description:
      'Bilingual EN/ES local platform for Aurora, Colorado. Events, jobs, businesses, real estate, multicultural food, and community forum.',
    icon: 'M12 2a10 10 0 100 20 10 10 0 000-20zM12 6v6l4 2',
    status: 'Live',
    url: 'https://auroratoday.devproflow.com',
    tech: ['Next.js', 'Supabase', 'FastAPI'],
  },
  {
    name: 'ASEAN Bakery',
    tagline: 'Artisan Bakery Experience',
    description:
      'Modern artisan bakery with ASEAN heritage and Colorado flair. Ghost-kitchen + pop-up model with smart ordering and loyalty program.',
    icon: 'M5 11h14v2H5v-2zM7 13v6h10v-6M9 6h6v3H9V6z',
    status: 'Live',
    url: 'https://asean-bakery.devproflow.com',
    tech: ['Next.js 14', 'Supabase', 'Stripe'],
  },
  {
    name: 'ASEAN Sportainment',
    tagline: 'Social-Sports Destination',
    description:
      'Premier social-sports hub with padel, pickleball, food court, VIP billiards, karaoke, and golf simulators. B2B lead generation engine included.',
    icon: 'M12 2a10 10 0 100 20 10 10 0 000-20zM12 6v6l4 2',
    status: 'Live',
    url: 'https://asean-sportainment.devproflow.com',
    tech: ['Next.js', 'FastAPI', 'Supabase'],
  },
  {
    name: 'PayBridge',
    tagline: 'PayPal Bridge',
    description:
      'Top-up PayPal, withdraw to bank, and pay CC-only subscriptions without a credit card. QRIS, VA, and e-wallet payments accepted.',
    icon: 'M3 10h18M3 14h18M7 6h10v12H7V6z',
    status: 'Live',
    url: 'https://paybridge.devproflow.com',
    tech: ['Next.js', 'PayPal API', 'Xendit'],
  },
  {
    name: 'Lumina Webmail',
    tagline: 'Self-Hosted Email Platform',
    description:
      'Gmail-like self-hosted webmail with Postfix, Dovecot, and Next.js. Full IMAP/SMTP support with dark mode and label management.',
    icon: 'M3 8l9 6 9-6M3 8v10a2 2 0 002 2h14a2 2 0 002-2V8M3 8a2 2 0 012-2h14a2 2 0 012 2',
    status: 'Live',
    url: 'https://webmail.devproflow.com',
    tech: ['Next.js', 'Postfix', 'Dovecot'],
  },
  {
    name: 'Lumina NutriGo',
    tagline: 'Nutrition & Meal Platform',
    description:
      'Nutrition fulfillment and meal-planning platform for Indonesia. Consumer app, B2B vendor portal, and nutrition engine with local food data.',
    icon: 'M12 21s-7-4.35-9.5-8.5C.5 8 3 4.5 6.5 4.5c2 0 3.5 1 5.5 3 2-2 3.5-3 5.5-3C21 4.5 23.5 8 21.5 12.5 19 16.65 12 21 12 21z',
    status: 'Live',
    url: 'https://nutrigo.devproflow.com',
    tech: ['Next.js', 'FastAPI', 'Smart Assistant'],
  },
  {
    name: 'The Calastia Terrace',
    tagline: 'Premium Property Showcase',
    description:
      'Exclusive housing showcase with mini CRM, auto-campaign, virtual tour, unit comparison, mortgage simulator, and smart chat.',
    icon: 'M3 12l9-9 9 9M5 10v10a1 1 0 001 1h12a1 1 0 001-1V10',
    status: 'Live',
    url: 'https://calastia.devproflow.com',
    tech: ['Next.js', 'i18n ID/EN', 'Smart Chat'],
  },
  {
    name: 'ArtistForge',
    tagline: 'Artist Growth Engine',
    description:
      'Automated growth and monetization engine for artists — automated content, brand-deal radar, gig booking, fan club, and copyright protection.',
    icon: 'M12 2l3 7h7l-5.5 4.5L18 21l-6-4-6 4 1.5-7.5L2 9h7z',
    status: 'Live',
    url: 'https://artistforge.devproflow.com',
    tech: ['Smart Automation', 'Booking', 'Polygon'],
  },
  {
    name: 'LuminaFlix',
    tagline: 'Streaming Platform',
    description: 'Enterprise movie & TV series streaming platform.',
    icon: 'M6 4l14 8-14 8V4z',
    status: 'Live',
    url: 'https://luminaflix.devproflow.com',
    tech: ['Next.js', 'Streaming', 'Catalog'],
  },
  {
    name: 'Lumina PDF Studio',
    tagline: 'PDF Editor & Toolkit',
    description:
      'Full-featured PDF editor — view, annotate, forms, signatures, redaction and OCR, in the browser.',
    icon: 'M7 3h8l4 4v14a1 1 0 01-1 1H7a1 1 0 01-1-1V4a1 1 0 011-1z',
    status: 'Early Access',
    url: 'https://pdfstudio.devproflow.com',
    tech: ['Next.js', 'PDFium WASM', 'Tauri'],
  },
  {
    name: 'SewaGo',
    tagline: 'Car Rental Platform',
    description:
      'Enterprise car rental platform with customer web app, admin dashboard, partner portal, and API.',
    icon: 'M5 11l1.5-4.5h11L19 11M5 11h14v6H5v-6zM7.5 17a1.5 1.5 0 100-3 1.5 1.5 0 000 3zm9 0a1.5 1.5 0 100-3 1.5 1.5 0 000 3z',
    status: '75%',
    url: '/coming-soon?name=SewaGo',
    tech: ['Next.js', 'FastAPI', 'Prisma'],
  },
  {
    name: 'Urban Pit Stop',
    tagline: 'Urban Recharge Hub',
    description:
      'Coffee & lifestyle hub concept — urban recharge points built around seven human needs.',
    icon: 'M4 8h13v8a4 4 0 01-4 4H8a4 4 0 01-4-4V8zm13 1h2a2.5 2.5 0 010 5h-2',
    status: '70%',
    url: '/coming-soon?name=Urban+Pit+Stop',
    tech: ['FastAPI', 'Next.js', 'Enterprise'],
  },
];

const capabilities = [
  {
    title: 'Shared Platform Core',
    description:
      'Authentication, payments, notifications, audit logging and observability ship with every product — built once, hardened everywhere.',
    icon: 'M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z',
  },
  {
    title: 'Self-Healing Operations',
    description:
      'Health checks, automatic restarts and queue-based recovery keep services alive around the clock — incidents are detected and resolved without manual intervention.',
    icon: 'M13 10V3L4 14h7v7l9-11h-7z',
  },
  {
    title: 'Event-Driven Automation',
    description:
      'Workers, schedulers and webhooks coordinate every workflow across the ecosystem — from content pipelines to transaction processing.',
    icon: 'M12 2a10 10 0 100 20 10 10 0 000-20zM12 7v5l3 3',
  },
  {
    title: 'Enterprise Compliance',
    description: 'OWASP Top 10, GDPR, SOC 2, HIPAA, PCI-DSS, WCAG 2.2, OAuth 2.1, JWT.',
    icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
  },
  {
    title: 'Omnichannel Delivery',
    description:
      'Email, Telegram, WhatsApp, Discord and push — every product ships with multi-channel notifications and CRM-ready hooks.',
    icon: 'M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z',
  },
  {
    title: 'Zero-Trust Edge',
    description:
      'Cloudflare-fronted delivery with TLS everywhere, token-gated internal services, CSP headers and per-route access policy.',
    icon: 'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z',
  },
];

const faqs = [
  {
    question: 'What is DevProFlow?',
    answer:
      'DevProFlow is a product ecosystem by Lumina Labs — 18 commercial products spanning fintech, music, community, automotive, lifestyle, and infrastructure. Every product inherits the same production-hardened core, ensuring enterprise-grade reliability and rapid delivery.',
  },
  {
    question: 'How does the shared core work?',
    answer:
      'Every product inherits the same foundation — authentication, database, analytics, security, and infrastructure. This means new products launch faster, with the same reliability and compliance standards as existing ones.',
  },
  {
    question: 'Are the products production-ready?',
    answer:
      'Eleven products are live in production today — MarktBit, Mosquemu, AuroraToday, ASEAN Bakery, ASEAN Sportainment, Lumina Webmail, NutriGo, The Calastia Terrace, ArtistForge, PayBridge and LuminaFlix. The rest are in active development with completion percentages shown on each card.',
  },
  {
    question: 'What industries does DevProFlow serve?',
    answer:
      'Our products span 10+ industries including fintech, music, religious communities, automotive, lifestyle, sports, food, local media, payments, and infrastructure.',
  },
  {
    question: 'Is DevProFlow open source?',
    answer:
      'DevProFlow is a commercial product ecosystem. Some components and tools may be open-sourced in the future. Contact us at hello@devproflow.com for partnership or licensing inquiries.',
  },
  {
    question: 'Can DevProFlow build something for us?',
    answer:
      'Yes — DevProFlow Studio is our engineering services arm. We deliver automation, integrations and infrastructure under fixed-scope engagements, operated to production standard. See devproflow.com/freelance or email hello@devproflow.com.',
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

const navLinks = [
  { href: '#products', label: 'Products' },
  { href: '#capabilities', label: 'Capabilities' },
  { href: '#stack', label: 'Tech Stack' },
  { href: '/about', label: 'About' },
  { href: '/freelance', label: 'Services' },
];

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || open ? 'bg-black/90 backdrop-blur-xl border-b border-[#292d30]' : 'bg-transparent'
      }`}
    >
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
          <a
            href="/freelance"
            className="hidden sm:inline-flex btn-white-pill text-xs !py-2 !px-4"
          >
            Start a Project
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
              Start a Project
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      <div className="absolute inset-0 hero-grid opacity-40" />
      <div className="absolute inset-0 noise-overlay" />
      <div className="absolute inset-0 spotlight-halo opacity-30" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-[#9281f7]/8 blur-[150px] animate-glow-pulse" />
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#292d30] bg-[#0a0a0c]/60 backdrop-blur-sm text-xs text-[#a1a4a5] mb-8 animate-fade-in">
          <span className="inline-block w-2 h-2 rounded-full bg-[#3ad389] animate-pulse" />
          <span className="font-mono-label">ecosystem.live</span>
          <span className="text-[#464a4d]">·</span>
          <span>11 products in production · 18 shipped</span>
        </div>
        <h1 className="text-5xl sm:text-7xl lg:text-8xl font-serif-display tracking-tight mb-6 animate-fade-up text-[#fcfdff]">
          One core.
          <br />
          <span className="text-iris">Infinite products.</span>
        </h1>
        <p
          className="text-base sm:text-xl text-[#a1a4a5] max-w-2xl mx-auto leading-relaxed mb-10 animate-fade-up"
          style={{ animationDelay: '0.1s' }}
        >
          DevProFlow is a product ecosystem by Lumina Labs — every product inherits the
          same hardened core: auth, payments, automation and observability. Ten platforms
          already run on it in production.
        </p>
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up"
          style={{ animationDelay: '0.2s' }}
        >
          <a href="#products" className="btn-white-pill inline-flex items-center gap-2">
            Explore Products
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
            About Lumina Labs
          </a>
        </div>
        <div
          className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-16 max-w-3xl mx-auto animate-fade-up"
          style={{ animationDelay: '0.3s' }}
        >
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-white">{stat.value}</div>
              <div className="text-xs text-[#a1a4a5] mt-1">{stat.label}</div>
              <div className="text-[10px] text-[#464a4d] mt-0.5 font-mono-label">{stat.sub}</div>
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

function PulseStrip() {
  const pulse = [
    { label: 'Live in production', value: 11, color: 'bg-[#3ad389]' },
    { label: 'In active build', value: 6, color: 'bg-[#ffca16]' },
    { label: 'On hold', value: 1, color: 'bg-[#6e727a]' },
  ];
  return (
    <section className="relative border-b border-[#292d30] bg-[#050506]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-10">
        <div className="flex items-center gap-2 font-mono-label text-[11px] uppercase tracking-[0.2em] text-[#464a4d]">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#3ad389] animate-pulse" />
          Ecosystem pulse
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

function Marquee() {
  return (
    <section className="relative py-10 border-y border-[#292d30] overflow-hidden">
      <div className="text-center text-xs text-[#464a4d] mb-6 font-mono-label uppercase tracking-widest">
        A single core. Infinite products. Built for what's next.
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

function CoverflowCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = products.length;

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
            <span className="font-mono-label">01 — The Collection</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif-display tracking-tight mb-4 text-[#fcfdff]">
            Explore the <span className="text-iris">ecosystem</span>
          </h2>
          <p className="text-[#a1a4a5] text-sm sm:text-base max-w-2xl mx-auto">
            Swipe or use arrow keys to browse. Click the center card to visit.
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
            aria-label="Previous product"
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
            aria-label="Next product"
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

          {products.map((product, i) => {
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
                  href={isActive && product.url !== '#' ? product.url : undefined}
                  target={isActive && product.url !== '#' ? '_blank' : undefined}
                  rel={isActive && product.url !== '#' ? 'noopener noreferrer' : undefined}
                  className={`block w-[340px] h-[420px] rounded-2xl p-6 transition-all duration-300 ${isActive ? 'frosted-card-active' : 'frosted-card'}`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center justify-center w-10 h-10 rounded-lg border border-[#292d30] bg-[#101012]">
                      <ProductIcon path={product.icon} className="w-5 h-5 text-white" />
                    </div>
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded font-mono-label ${product.status === 'Live' || product.status === 'Production' || product.status === '100%' ? 'bg-[#3ad389]/10 text-[#3ad389] border border-[#3ad389]/20' : 'bg-[#ffca16]/10 text-[#ffca16] border border-[#ffca16]/20'}`}
                    >
                      {product.status}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-white mb-1">{product.name}</h3>
                  <p className="text-sm text-iris mb-3">{product.tagline}</p>
                  <p className="text-sm text-[#a1a4a5] leading-relaxed mb-4 line-clamp-4">
                    {product.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {product.tech.map((t) => (
                      <span
                        key={t}
                        className="text-[10px] px-2 py-0.5 rounded bg-white/5 border border-[#292d30] text-[#a1a4a5]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {product.status.endsWith('%') && (
                    <div className="mb-2">
                      <div className="flex items-center justify-between text-[10px] font-mono-label text-[#6e727a] mb-1.5">
                        <span>build progress</span>
                        <span>{product.status}</span>
                      </div>
                      <div className="h-1 rounded-full bg-[#1a1d20] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#9281f7] to-[#3ad389] transition-all duration-700"
                          style={{ width: product.status }}
                        />
                      </div>
                    </div>
                  )}

                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="flex items-center gap-1 text-xs text-iris">
                      <span>{isActive ? 'Visit' : '—'}</span>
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
          {products.map((_, i) => (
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

function Capabilities() {
  return (
    <section id="capabilities" className="relative py-24 scroll-mt-16 border-y border-[#292d30]">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#292d30] bg-[#0a0a0c] text-xs text-[#a1a4a5] mb-4">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#9281f7]" />
            02 — Platform Capabilities
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif-display tracking-tight mb-4 text-[#fcfdff]">
            Engineered for <span className="text-iris">scale and resilience</span>
          </h2>
          <p className="text-[#a1a4a5] text-sm sm:text-base max-w-2xl mx-auto">
            Every product inherits the same production-hardened core — so each new
            launch starts at enterprise baseline, not from zero.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {capabilities.map((cap, i) => (
            <div
              key={cap.title}
              className="group p-6 animate-fade-up"
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-white/5 border border-[#292d30] mb-4">
                <ProductIcon path={cap.icon} className="w-5 h-5 text-white" />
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

function ServicesBand() {
  return (
    <section className="relative py-20 border-b border-[#292d30]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="rounded-2xl border border-[#292d30] bg-gradient-to-br from-[#0a0a0c] to-[#101014] p-10 sm:p-14 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <div className="font-mono-label text-[11px] text-iris uppercase tracking-[0.2em] mb-3">
              DevProFlow Studio — engineering services
            </div>
            <h3 className="text-2xl sm:text-4xl font-serif-display tracking-tight text-[#fcfdff] mb-3">
              The same engineering, <span className="text-iris">for your business</span>
            </h3>
            <p className="text-sm sm:text-base text-[#a1a4a5] leading-relaxed">
              Process automation, smart conversational systems, cloud infrastructure and data
              pipelines — delivered under fixed-scope engagements and operated to the
              standard of our own production fleet.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row lg:flex-col gap-3 flex-shrink-0">
            <a href="/freelance" className="btn-white-pill inline-flex items-center gap-2">
              View Services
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

function TechStack() {
  return (
    <section id="stack" className="relative py-24 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#292d30] bg-[#0a0a0c] text-xs text-[#a1a4a5] mb-4">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#9281f7]" />
            03 — Tech Stack
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif-display tracking-tight mb-4 text-[#fcfdff]">
            Powered by <span className="text-iris">modern tools</span>
          </h2>
          <p className="text-[#a1a4a5] text-sm sm:text-base max-w-2xl mx-auto">
            A carefully curated stack optimized for performance and scale.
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

function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="relative py-24 scroll-mt-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#292d30] bg-[#0a0a0c] text-xs text-[#a1a4a5] mb-4">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#9281f7]" />
            <span className="font-mono-label">04 — Questions? Answers.</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif-display tracking-tight mb-4 text-[#fcfdff]">
            Frequently asked <span className="text-iris">questions</span>
          </h2>
          <p className="text-[#a1a4a5] text-sm sm:text-base max-w-2xl mx-auto">
            Everything you need to know about DevProFlow and the Lumina ecosystem.
          </p>
        </div>
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="rounded-lg border border-[#292d30] bg-[#0a0a0c] overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left hover:bg-[#101012] transition-colors"
              >
                <span className="text-sm font-semibold text-white pr-4">{faq.question}</span>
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
                <p className="px-5 pb-5 text-sm text-[#a1a4a5] leading-relaxed">{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="relative py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="rounded-lg border border-[#292d30] bg-[#0a0a0c] p-10 sm:p-16 text-center">
          <h2 className="text-3xl sm:text-5xl font-serif-display tracking-tight mb-4 text-[#fcfdff]">
            Want to see the <span className="text-iris">full ecosystem?</span>
          </h2>
          <p className="text-[#a1a4a5] text-sm sm:text-base max-w-xl mx-auto mb-8">
            Explore the full collection — each product with detailed specs, capabilities, and
            completion status.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="/products" className="btn-white-pill inline-flex items-center gap-2">
              View All Products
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
              About Lumina Labs
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const cols = [
    {
      title: 'Ecosystem',
      links: [
        { label: 'All Products', href: '/products' },
        { label: 'Live Platforms', href: '/#products' },
        { label: 'Capabilities', href: '/#capabilities' },
      ],
    },
    {
      title: 'Studio',
      links: [
        { label: 'Engineering Services', href: '/freelance' },
        { label: 'Start a Project', href: 'mailto:hello@devproflow.com?subject=Project%20inquiry' },
        { label: 'About Lumina Labs', href: '/about' },
      ],
    },
    {
      title: 'Legal',
      links: [
        { label: 'Privacy', href: '/privacy' },
        { label: 'Data Deletion', href: '/delete-data' },
        { label: 'Contact', href: 'mailto:hello@devproflow.com' },
      ],
    },
  ];
  return (
    <footer className="relative border-t border-[#292d30] pt-14 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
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
              A product ecosystem on a shared, production-hardened core — built,
              deployed and operated by Lumina Labs.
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
          <div className="text-xs text-[#464a4d]">© 2026 Lumina Labs · devproflow.com</div>
          <div className="flex items-center gap-2 text-[10px] font-mono-label text-[#464a4d]">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#3ad389]" />
            all systems operational
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Nav />
      <Hero />
      <PulseStrip />
      <Marquee />
      <CoverflowCarousel />
      <Capabilities />
      <ServicesBand />
      <TechStack />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  );
}
