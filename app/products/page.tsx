import type { Metadata } from 'next';
import LangSwitcher from '../../components/lang-switcher';
import { getT } from '../../lib/i18n';

export const metadata: Metadata = {
  title: 'Products — DevProFlow Lumina',
  description:
    'A curated collection of products — spanning fintech, music, community, automotive, and more.',
};

type ProductStatus = 'Deployed' | 'Production Ready' | 'High' | 'Mid' | 'Early' | 'Concept';

type Product = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  category: string;
  tech: string[];
  features: string[];
  status: ProductStatus;
  statusLabel: string;
  completion: number;
  url: string;
  deploy: string;
  icon: string;
  accent: string;
};

const products: Product[] = [
  {
    id: 'marktbit',
    name: 'Lumina MarktBit',
    tagline: 'Crypto + Global Stocks Signal Dashboard',
    description:
      'Real-time signal dashboard for crypto and global stocks. Get alerts, track trends, and make informed decisions.',
    category: 'Fintech',
    tech: ['Real-Time Dashboard', 'Multi-Market', 'Alert System', 'Analytics'],
    features: [
      'Real-time signals for crypto and global stocks',
      'Market trend analysis & predictions',
      'Price alerts & notifications',
      'Multi-market dashboard in one view',
      'Historical performance tracking',
    ],
    status: 'Deployed',
    statusLabel: 'Live',
    completion: 100,
    url: 'https://marktbit.devproflow.com',
    deploy: 'VPS',
    icon: 'M3 3v18h18M7 14l4-4 4 4 6-6',
    accent: 'from-amber-500 to-orange-600',
  },
  {
    id: 'chrome-ext',
    name: 'Chrome Extension Factory',
    tagline: '300+ extensions across 8 categories',
    description:
      '300+ browser extensions to boost productivity, research, writing, and learning. Tools for students, professionals, and creators.',
    category: 'Browser Extensions',
    tech: ['300+ Products', '8 Categories', 'Productivity Tools', 'Academic Tools'],
    features: [
      'Academic tools: research, citation, study aids',
      'Productivity tools: focus boosters, time management',
      'Writing tools: grammar checker, coherence checker',
      'PDF tools: extraction, analysis, conversion',
    ],
    status: 'High',
    statusLabel: '97% Complete',
    completion: 97,
    url: '/coming-soon?name=Chrome+Extension+Factory',
    deploy: 'Chrome Web Store',
    icon: 'M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M9 5h6a2 2 0 012 2v10a2 2 0 01-2 2H9a2 2 0 01-2-2V7a2 2 0 012-2z',
    accent: 'from-green-500 to-emerald-600',
  },
  {
    id: 'mosquemu',
    name: 'Mosquemu',
    tagline: 'Digital mosque management platform',
    description:
      'Mosque management platform serving a global network — prayer schedules, events, and announcements in one place. Available in 14 languages.',
    category: 'Religious & Community',
    tech: ['Web + Mobile', 'Multi-Language', 'Prayer Schedule', 'Event Management'],
    features: [
      'Prayer schedule management',
      'Event management',
      'Smart announcements',
      'Multi-language support (14 languages)',
      'Web + mobile app + public website',
    ],
    status: 'Deployed',
    statusLabel: 'Live',
    completion: 100,
    url: 'https://mosquemu.devproflow.com',
    deploy: 'VPS + EAS Build',
    icon: 'M12 2L2 12h3v8h14v-8h3L12 2z',
    accent: 'from-teal-500 to-cyan-600',
  },
  {
    id: 'drivex-pro',
    name: 'DriveX Pro',
    tagline: 'Enterprise automotive platform',
    description:
      'Enterprise automotive ecosystem — B2C marketplace, B2B fleet management, autocare service and marketing engine.',
    category: 'Automotive',
    tech: ['Multi-App Ecosystem', 'B2C + B2B', 'Autocare Service', 'Marketing Engine'],
    features: [
      'B2C vehicle marketplace',
      'B2B fleet management',
      'Autocare & service booking',
      'Marketing and lead engine',
    ],
    status: 'Mid',
    statusLabel: '85% Complete',
    completion: 85,
    url: '/coming-soon?name=DriveX+Pro',
    deploy: 'VPS',
    icon: 'M5 11l1.5-4.5h11L19 11M5 11h14v6H5v-6z',
    accent: 'from-red-500 to-rose-600',
  },
  {
    id: 'live-speak',
    name: 'Live Speak',
    tagline: 'Multi-platform voice & streaming',
    description:
      'Voice cloning and streaming platform. Create realistic voice clones and stream in real-time across desktop, mobile, and browser.',
    category: 'Media & Streaming',
    tech: ['Voice Cloning', 'Desktop + Mobile', 'Real-Time Streaming', 'Multi-Platform'],
    features: [
      'Realistic voice cloning',
      'Chrome extension + Desktop + Mobile',
      'Real-time streaming',
      'Multi-device sync',
    ],
    status: 'High',
    statusLabel: 'Built · On Hold',
    completion: 100,
    url: '/coming-soon?name=Live+Speak',
    deploy: 'TBD',
    icon: 'M12 14a3 3 0 003-3V5a3 3 0 00-6 0v6a3 3 0 003 3z M19 11a7 7 0 01-14 0M12 18v4',
    accent: 'from-blue-500 to-indigo-600',
  },
  {
    id: 'auto-life-diary',
    name: 'Auto Life Diary',
    tagline: 'Smart life diary',
    description:
      'Smart journaling app that automatically captures and organizes your daily activities. Your life, documented effortlessly.',
    category: 'Lifestyle & Productivity',
    tech: ['Smart Journaling', 'Auto-Capture', 'Pattern Recognition', 'Categorization'],
    features: [
      'Automatic daily journaling',
      'Context-aware activity tracking',
      'Pattern recognition over time',
      'Smart categorization',
    ],
    status: 'Early',
    statusLabel: 'Early Stage',
    completion: 20,
    url: '/coming-soon?name=Auto+Life+Diary',
    deploy: 'TBD',
    icon: 'M6 2v20l6-4 6 4V2H6z',
    accent: 'from-pink-500 to-rose-600',
  },
  {
    id: 'auroratoday',
    name: 'AuroraToday',
    tagline: 'Bilingual local digital platform',
    description:
      'Bilingual EN/ES local platform for Aurora, Colorado. Events, jobs, businesses, real estate, multicultural food, and community forum.',
    category: 'Local & Community',
    tech: ['Bilingual EN/ES', 'Local News', 'Job Board', 'Real Estate'],
    features: [
      'Bilingual content (English/Spanish)',
      'Local events, jobs, and business directory',
      'Real estate listings with market data',
      'Multicultural food atlas with 15+ cuisines',
      'Community forum with smart moderation',
    ],
    status: 'Deployed',
    statusLabel: 'Live',
    completion: 100,
    url: 'https://auroratoday.devproflow.com',
    deploy: 'VPS',
    icon: 'M12 2a10 10 0 100 20 10 10 0 000-20zM12 6v6l4 2',
    accent: 'from-cyan-500 to-blue-600',
  },
  {
    id: 'asean-bakery',
    name: 'ASEAN Bakery',
    tagline: 'Artisan bakery experience',
    description:
      'Modern artisan bakery with ASEAN heritage and Colorado flair. Ghost-kitchen + pop-up model with smart ordering and loyalty program.',
    category: 'Food & Lifestyle',
    tech: ['Smart Ordering', 'Loyalty Program', 'Calendar Slots', 'Supabase'],
    features: [
      'Immersive landing with bento grid hero',
      'Smart ordering with calendar availability',
      'Loyalty and membership tiers',
      'Content engine with SEO blog and cultural stories',
      'Operations admin with CMS-lite',
    ],
    status: 'Deployed',
    statusLabel: 'Live',
    completion: 100,
    url: 'https://asean-bakery.devproflow.com',
    deploy: 'VPS',
    icon: 'M5 11h14v2H5v-2zM7 13v6h10v-6M9 6h6v3H9V6z',
    accent: 'from-amber-500 to-yellow-600',
  },
  {
    id: 'asean-sportainment',
    name: 'ASEAN Sportainment',
    tagline: 'Social-sports destination hub',
    description:
      'Premier social-sports hub with padel, pickleball, food court, VIP billiards, karaoke, and golf simulators. B2B lead generation engine included.',
    category: 'Sports & Entertainment',
    tech: ['Booking System', 'B2B Lead Gen', 'Membership', 'Smart Assistant'],
    features: [
      'Consumer booking and membership system',
      'Venue showcase with 24,185 sq ft facility',
      '3-tier B2B lead generation engine',
      'Smart assistant for customer support',
      'Multi-platform revenue streams',
    ],
    status: 'Deployed',
    statusLabel: 'Live',
    completion: 100,
    url: 'https://asean-sportainment.devproflow.com',
    deploy: 'VPS',
    icon: 'M12 2a10 10 0 100 20 10 10 0 000-20zM12 6v6l4 2',
    accent: 'from-green-500 to-teal-600',
  },
  {
    id: 'paybridge',
    name: 'PayBridge',
    tagline: 'PayPal withdrawal fee comparator',
    description:
      'Non-custodial remittance comparison across global payout corridors — estimated fees, live FX rates and payout speed across six channels, before you pick a provider.',
    category: 'Fintech & Payments',
    tech: ['Fee Comparison', 'Live FX Rates', 'Non-Custodial', '6 Channels'],
    features: [
      'Compare PayPal Direct, Wise and regional payout channels side-by-side',
      'Live FX rates with explicit source & fetch time',
      'Auto-ranking by withdrawal amount',
      'No account, no KYC, no funds handled — free to use',
    ],
    status: 'Deployed',
    statusLabel: 'Live',
    completion: 100,
    url: 'https://paybridge.devproflow.com',
    deploy: 'VPS',
    icon: 'M3 10h18M3 14h18M7 6h10v12H7V6z',
    accent: 'from-blue-500 to-indigo-600',
  },
  {
    id: 'lumina-webmail',
    name: 'Lumina Webmail',
    tagline: 'Self-hosted email platform',
    description:
      'Gmail-like self-hosted webmail with Postfix, Dovecot, and Next.js. Full IMAP/SMTP support with dark mode and label management.',
    category: 'Infrastructure',
    tech: ['Postfix', 'Dovecot', 'IMAP/SMTP', 'Self-Hosted'],
    features: [
      'Gmail-like UI with dark/light mode',
      'Full IMAP/SMTP support via Postfix + Dovecot',
      'Compose, reply, forward, search',
      'Folders, labels, and contact management',
      'DKIM signing and spam filtering',
    ],
    status: 'Deployed',
    statusLabel: 'Live',
    completion: 100,
    url: 'https://webmail.devproflow.com',
    deploy: 'VPS',
    icon: 'M3 8l9 6 9-6M3 8v10a2 2 0 002 2h14a2 2 0 002-2V8M3 8a2 2 0 012-2h14a2 2 0 012 2',
    accent: 'from-slate-500 to-gray-600',
  },
  {
    id: 'nutrigo',
    name: 'Lumina NutriGo',
    tagline: 'Nutrition & meal-planning platform',
    description:
      'Client deployment for a Southeast Asian nutrition program — meal planning on national data (AKG/TKPI), consumer app, B2B vendor portal, nutrition engine.',
    category: 'Health & Nutrition',
    tech: ['Meal Planning', 'B2B Vendor Portal', 'Smart Assistant', 'Nutrition Engine'],
    features: [
      'Meal planning on national nutrition data (AKG/TKPI)',
      'Consumer web app + vendor/dapur B2B portal',
      'Smart assistant with multi-turn context',
      'Admin dashboard and ops suite',
      'API replica with failover',
    ],
    status: 'Deployed',
    statusLabel: 'Live',
    completion: 100,
    url: 'https://nutrigo.devproflow.com',
    deploy: 'VPS',
    icon: 'M12 21s-7-4.35-9.5-8.5C.5 8 3 4.5 6.5 4.5c2 0 3.5 1 5.5 3 2-2 3.5-3 5.5-3C21 4.5 23.5 8 21.5 12.5 19 16.65 12 21 12 21z',
    accent: 'from-lime-500 to-green-600',
  },
  {
    id: 'calastia',
    name: 'The Calastia Terrace',
    tagline: 'Premium property showcase',
    description:
      'Exclusive housing showcase with mini CRM, auto-campaign, virtual tour, unit comparison, mortgage simulator, and smart chat.',
    category: 'Real Estate',
    tech: ['Mini CRM', 'Virtual Tour', 'KPR Simulator', 'Smart Chat'],
    features: [
      'Premium landing with dark mode & i18n ID/EN',
      'Virtual tour & unit comparison',
      'KPR/mortgage simulator',
      'Mini CRM + auto-campaign',
      'Smart chat assistant',
    ],
    status: 'Deployed',
    statusLabel: 'Live',
    completion: 100,
    url: 'https://calastia.devproflow.com',
    deploy: 'VPS',
    icon: 'M3 12l9-9 9 9M5 10v10a1 1 0 001 1h12a1 1 0 001-1V10',
    accent: 'from-stone-500 to-amber-700',
  },
  {
    id: 'green-dalung',
    name: 'Green Dalung Serang',
    tagline: 'Residential project showcase — Serang, Banten',
    description:
      'Public showcase site for the Green Dalung Serang residential project — project information and sales-inquiry handoff.',
    category: 'Real Estate',
    tech: ['Showcase Site', 'Project Info', 'Sales Inquiry'],
    features: [
      'Residential project showcase',
      'Project information hub',
      'Sales-inquiry handoff',
    ],
    status: 'Deployed',
    statusLabel: 'Live',
    completion: 100,
    url: 'https://green-dalung.devproflow.com',
    deploy: 'VPS',
    icon: 'M3 12l9-9 9 9M5 10v10a1 1 0 001 1h12a1 1 0 001-1V10',
    accent: 'from-emerald-500 to-green-700',
  },
  {
    id: 'emerald-village',
    name: 'Emerald Village',
    tagline: 'Residential project showcase — Kramatwatu, Serang',
    description:
      'Public showcase site for the Emerald Village residential project — approved unit information, provisional pricing, and sales inquiries.',
    category: 'Real Estate',
    tech: ['Showcase Site', 'Unit Info', 'Sales Inquiry'],
    features: [
      'Residential project showcase',
      'Approved unit information',
      'Provisional pricing display',
      'Sales-inquiry handoff',
    ],
    status: 'Deployed',
    statusLabel: 'Live',
    completion: 100,
    url: 'https://emerald-village.devproflow.com',
    deploy: 'VPS',
    icon: 'M3 12l9-9 9 9M5 10v10a1 1 0 001 1h12a1 1 0 001-1V10',
    accent: 'from-teal-500 to-emerald-700',
  },
  {
    id: 'artistforge',
    name: 'ArtistForge',
    tagline: 'Reusable artist-site engine',
    description:
      'Deploy-ready artist platform — swap one profile config to launch a new artist site. Automated content, brand-deal radar, gig booking, paid fan club, Polygon copyright.',
    category: 'Creator Economy',
    tech: ['Smart Automation', 'Booking', 'Polygon', 'Fan Club'],
    features: [
      'Automated content engine',
      'Brand deal radar',
      'Live gig & session booking',
      'Paid fan club',
      'Micro-originals with Polygon copyright',
    ],
    status: 'Deployed',
    statusLabel: 'Live',
    completion: 100,
    url: 'https://artistforge.devproflow.com',
    deploy: 'VPS',
    icon: 'M12 2l3 7h7l-5.5 4.5L18 21l-6-4-6 4 1.5-7.5L2 9h7z',
    accent: 'from-fuchsia-500 to-pink-600',
  },
  {
    id: 'lumina-flix',
    name: 'LuminaFlix',
    tagline: 'Movie & TV streaming platform',
    description: 'Enterprise movie & TV series streaming platform.',
    category: 'Media & Streaming',
    tech: ['Streaming', 'Catalog', 'Next.js', 'Watchlist'],
    features: [
      'Movie & TV series catalog',
      'Streaming playback',
      'Watchlist & search',
      'Enterprise-grade backend',
    ],
    status: 'Deployed',
    statusLabel: 'Live',
    completion: 100,
    url: 'https://luminaflix.devproflow.com',
    deploy: 'VPS',
    icon: 'M6 4l14 8-14 8V4z',
    accent: 'from-red-600 to-rose-700',
  },
  {
    id: 'sewago',
    name: 'SewaGo',
    tagline: 'Enterprise car rental platform',
    description:
      'Enterprise car rental platform with customer web app, admin dashboard, partner portal, and API.',
    category: 'Automotive',
    tech: ['Booking System', 'Fleet Admin', 'Partner Portal', 'API Replica'],
    features: [
      'Customer booking web app',
      'Fleet admin dashboard',
      'Partner portal',
      'API with replica failover',
      '16 enterprise features',
    ],
    status: 'Mid',
    statusLabel: 'In Development',
    completion: 75,
    url: '/coming-soon?name=SewaGo',
    deploy: 'VPS',
    icon: 'M5 11l1.5-4.5h11L19 11M5 11h14v6H5v-6zM7.5 17a1.5 1.5 0 100-3 1.5 1.5 0 000 3zm9 0a1.5 1.5 0 100-3 1.5 1.5 0 000 3z',
    accent: 'from-indigo-500 to-blue-600',
  },
  {
    id: 'urban-pitstop',
    name: 'Lumina Urban Pit Stop',
    tagline: 'Urban recharge hub',
    description:
      'Coffee & lifestyle hub concept — urban recharge points built around seven human needs.',
    category: 'Food & Lifestyle',
    tech: ['Lifestyle Hub', 'Community', 'Events', 'Enterprise API'],
    features: [
      'Coffee & lifestyle hub',
      'Work, meet & relax spaces',
      'Community & events',
      'Enterprise FastAPI backend',
    ],
    status: 'Mid',
    statusLabel: 'In Development',
    completion: 70,
    url: '/coming-soon?name=Urban+Pit+Stop',
    deploy: 'VPS',
    icon: 'M4 8h13v8a4 4 0 01-4 4H8a4 4 0 01-4-4V8zm13 1h2a2.5 2.5 0 010 5h-2',
    accent: 'from-orange-500 to-amber-600',
  },
  {
    id: 'pdfstudio',
    name: 'Lumina PDF Studio',
    tagline: 'PDF editor & toolkit',
    description:
      'Full-featured PDF editor — view, annotate, forms, signatures, redaction and OCR, in the browser.',
    category: 'Productivity',
    tech: ['PDFium WASM', 'Next.js', 'Tauri Desktop', 'OCR'],
    features: [
      'View, annotate & edit PDFs',
      'Forms & digital signatures',
      'Redaction & OCR',
      'Web app + desktop wrapper',
    ],
    status: 'Deployed',
    statusLabel: 'Live',
    completion: 100,
    url: 'https://pdfstudio.devproflow.com',
    deploy: 'VPS',
    icon: 'M7 3h8l4 4v14a1 1 0 01-1 1H7a1 1 0 01-1-1V4a1 1 0 011-1z',
    accent: 'from-slate-500 to-gray-600',
  },
  {
    id: 'siteplan-revenue',
    name: 'Siteplan Revenue',
    tagline: 'Property siteplan & cashflow suite',
    description:
      'Browser-based 2D siteplan editor (CAD-like canvas) with a real Excel cashflow engine — multi-site zoning, public parcel overlays, and revenue simulation for property developers.',
    category: 'PropTech',
    tech: ['Canvas Editor', 'Excel Engine', 'Geo Overlays', 'Multi-Site'],
    features: [
      'CAD-like 2D siteplan editor in the browser',
      'Native Excel cashflow workbook evaluator',
      'Typed zoning with public parcel overlays',
      'Multi-site portfolio management',
      'Revenue & scenario simulation',
    ],
    status: 'Deployed',
    statusLabel: 'Live',
    completion: 100,
    url: 'https://siteplan-revenue.devproflow.com',
    deploy: 'VPS',
    icon: 'M3 3h18v18H3zM9 3v18M3 9h18',
    accent: 'from-emerald-500 to-green-700',
  },
  {
    id: 'goodsbooks',
    name: 'GoodsBooks',
    tagline: 'Restaurant inventory platform',
    description:
      'Inventory layer for restaurants — anti-negative stock ledger, demand forecast from POS sales, physical count variance and procurement with receiving QC. Sits on top of Square/Clover/Toast.',
    category: 'Food Tech & B2B',
    tech: ['Stock Ledger', 'POS Sync', 'Forecasting', 'Procurement'],
    features: [
      'Anti-negative stock ledger',
      'Demand forecast from POS sales data',
      'Physical count + variance tracking',
      'Procurement and receiving QC',
      'Runs above existing POS — not a replacement',
    ],
    status: 'Deployed',
    statusLabel: 'Live',
    completion: 100,
    url: 'https://goodsbooks.devproflow.com',
    deploy: 'VPS',
    icon: 'M21 8l-9-5-9 5v8l9 5 9-5V8zM3 8l9 5 9-5M12 13v8',
    accent: 'from-yellow-500 to-amber-600',
  },
  {
    id: 'aman-cafe',
    name: 'Aman Cafe',
    tagline: 'F&B venue platform — client deployment',
    description:
      'Cafe & restaurant platform — digital menu, QR/WhatsApp ordering, reservations and a full admin suite for orders, menu and venue settings. Live client deployment.',
    category: 'Food & Hospitality',
    tech: ['Digital Menu', 'QR Ordering', 'Reservations', 'Admin Suite'],
    features: [
      'Public venue site + digital menu',
      'QR table ordering via WhatsApp',
      'Reservation management',
      'Orders, menu CRUD and settings admin',
      'Live client deployment',
    ],
    status: 'Deployed',
    statusLabel: 'Live',
    completion: 100,
    url: 'https://aman-cafe.devproflow.com',
    deploy: 'VPS',
    icon: 'M17 8h1a4 4 0 010 8h-1M3 8h14v7a4 4 0 01-4 4H7a4 4 0 01-4-4V8zM7 2v2M11 2v2M15 2v2',
    accent: 'from-orange-500 to-red-600',
  },
  {
    id: 'musicverse',
    name: 'Lumina MusicVerse',
    tagline: 'Music marketplace & engine',
    description:
      'Automated music marketplace with dual-engine smart system — provider-chained generation, event-driven architecture and a self-evolving layer.',
    category: 'Music & Creator',
    tech: ['Dual-Engine', 'Prisma', 'Event-Driven', 'Monorepo'],
    features: [
      'Dual-engine music system',
      'Provider-chained generation pipeline',
      'Event-driven architecture',
      'Self-evolving content layer',
    ],
    status: 'Mid',
    statusLabel: 'In Development',
    completion: 40,
    url: '/coming-soon?name=Lumina+MusicVerse',
    deploy: 'VPS',
    icon: 'M9 18V5l12-2v13M9 18a3 3 0 11-6 0 3 3 0 016 0zm12-2a3 3 0 11-6 0 3 3 0 016 0z',
    accent: 'from-violet-500 to-purple-600',
  },
  {
    id: 'caelum',
    name: 'Lumina Caelum',
    tagline: 'Enterprise CRM platform',
    description:
      'Enterprise CRM product line — marketing surface plus API, admin, portal and replica components on the shared core.',
    category: 'Business & CRM',
    tech: ['Next.js 15', 'Multi-App', 'Enterprise', 'API Replica'],
    features: [
      'CRM landing, pricing and features',
      'API + replica failover',
      'Admin dashboard & partner portal',
      'Built on the shared platform core',
    ],
    status: 'Early',
    statusLabel: 'Early Stage',
    completion: 10,
    url: '/coming-soon?name=Lumina+Caelum',
    deploy: 'VPS',
    icon: 'M17.5 19a4.5 4.5 0 100-9 6 6 0 00-11.5 1.5A4 4 0 007.5 19h10z',
    accent: 'from-sky-500 to-blue-600',
  },
];

const statusColors: Record<ProductStatus, string> = {
  Deployed: 'bg-[#10291f] border-[#1f4d38] text-[#3ad389]',
  'Production Ready': 'bg-[#10291f] border-[#1f4d38] text-[#3ad389]',
  High: 'bg-[#2b2414] border-[#4c3a15] text-[#ffca16]',
  Mid: 'bg-[#2b2414] border-[#4c3a15] text-[#ffca16]',
  Early: 'bg-[#2a1a1c] border-[#4a2a2f] text-[#ff7a7a]',
  Concept: 'bg-[#1a1d20] border-[#2d3238] text-[#6e727a]',
};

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

function ProductCard({ product, t }: { product: Product; t: import('../../lib/i18n').Dict }) {
  return (
    <div className="group rounded-lg border border-[#292d30] bg-[#0a0a0c] p-6 transition-colors hover:border-[#3a3f44]">
      <div className="flex items-start justify-between mb-5">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-12 h-12 rounded-lg border border-[#292d30] bg-black text-white">
            <ProductIcon path={product.icon} className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs text-[#6e727a] font-mono-label">{product.category}</div>
            <h3 className="text-base font-semibold text-white group-hover:text-iris transition-colors">
              {product.name}
            </h3>
          </div>
        </div>
        <span
          className={`text-[10px] px-2 py-0.5 rounded-full font-mono-label border ${statusColors[product.status]}`}
        >
          {product.statusLabel}
        </span>
      </div>

      <p className="text-sm text-[#a1a4a5] mb-2">{product.tagline}</p>
      <p className="text-xs text-[#6e727a] leading-relaxed mb-5">{product.description}</p>

      <div className="mb-5">
        <div className="flex items-center justify-between mb-1">
          <span className="text-[11px] text-[#6e727a]">{t.productsPage.completion}</span>
          <span className="text-[11px] font-mono-label text-white">{product.completion}%</span>
        </div>
        <div className="h-1.5 rounded-full bg-[#1a1c22] overflow-hidden">
          <div
            className="h-full rounded-full bg-iris transition-all duration-700"
            style={{ width: `${product.completion}%` }}
          />
        </div>
      </div>

      <div className="mb-5">
        <p className="text-[11px] uppercase tracking-[0.2em] text-[#464a4d] mb-3">{t.productsPage.keyFeatures}</p>
        <ul className="space-y-1.5">
          {product.features.slice(0, 5).map((feature, i) => (
            <li key={i} className="flex items-start gap-2 text-xs text-[#a1a4a5]">
              <span className="mt-1 inline-block h-1 w-1 rounded-full bg-iris" />
              {feature}
            </li>
          ))}
          {product.features.length > 5 && (
            <li className="text-xs text-[#6e727a] pl-4">+{product.features.length - 5} {t.productsPage.more}</li>
          )}
        </ul>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-5">
        {product.tech.map((t) => (
          <span
            key={t}
            className="text-[10px] px-2 py-0.5 rounded-full border border-[#292d30] text-[#a1a4a5]"
          >
            {t}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-end pt-3 border-t border-[#292d30] text-[11px] text-[#6e727a]">
        {product.url !== '#' && (
          <a
            href={product.url}
            target={product.url.startsWith('/') ? undefined : '_blank'}
            rel={product.url.startsWith('/') ? undefined : 'noopener noreferrer'}
            className="flex items-center gap-1 text-white"
          >
            {t.productsPage.visit}
            <svg
              className="w-3 h-3"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        )}
      </div>
    </div>
  );
}

export default async function ProductsPage() {
  const { t } = await getT();
  const sorted = [...products].sort((a, b) => b.completion - a.completion);

  const totalProducts = products.length;
  const deployed = products.filter(
    (p) => p.status === 'Deployed' || p.status === 'Production Ready',
  ).length;
  const highProgress = products.filter((p) => p.status === 'High').length;
  const categories = [...new Set(products.map((p) => p.category))];

  const itemListJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'DevProFlow Product Ecosystem',
    itemListElement: products
      .filter((p) => p.url.startsWith('https://'))
      .map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: p.name,
        url: p.url,
      })),
  };

  return (
    <main className="min-h-screen bg-black text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />
      <div className="fixed inset-0 spotlight-halo opacity-20 pointer-events-none" />

      <nav className="z-10 border-b border-[#292d30] bg-black/80 backdrop-blur-xl sticky top-0">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <a
            href="/"
            className="text-sm font-semibold text-white hover:text-iris transition-colors"
          >
            ← DevProFlow
          </a>
          <div className="flex items-center gap-4 text-xs text-[#a1a4a5]">
            <a href="/" className="hover:text-white transition-colors">
              Home
            </a>
            <a href="/about" className="hover:text-white transition-colors">
              {t.nav.about}
            </a>
            <a href="/invest" className="hover:text-white transition-colors">
              {t.nav.invest}
            </a>
            <span className="text-white">{t.nav.products}</span>
            <LangSwitcher compact />
          </div>
        </div>
      </nav>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 py-16 space-y-12">
        <div className="text-center space-y-6 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#292d30] bg-[#0a0a0c] text-xs text-[#a1a4a5]">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-iris" />
            {t.productsPage.sub}
          </div>
          <h1 className="text-4xl sm:text-5xl font-serif-display text-white">
            {t.productsPage.title}
          </h1>
          <p className="text-sm text-[#a1a4a5] max-w-2xl mx-auto">{t.about.aboutDesc}</p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-lg border border-[#292d30] bg-[#0a0a0c] p-4">
              <div className="text-xs text-[#6e727a] font-mono-label uppercase tracking-wide">
                {t.productsPage.statProducts}
              </div>
              <div className="text-2xl font-semibold text-white">{totalProducts}</div>
            </div>
            <div className="rounded-lg border border-[#292d30] bg-[#0a0a0c] p-4">
              <div className="text-xs text-[#6e727a] font-mono-label uppercase tracking-wide">
                {t.productsPage.statReady}
              </div>
              <div className="text-2xl font-semibold text-[#3ad389]">{deployed}</div>
            </div>
            <div className="rounded-lg border border-[#292d30] bg-[#0a0a0c] p-4">
              <div className="text-xs text-[#6e727a] font-mono-label uppercase tracking-wide">
                {t.productsPage.statCategories}
              </div>
              <div className="text-2xl font-semibold text-white">{categories.length}</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-up">
          {sorted.map((product) => (
            <ProductCard key={product.id} product={product} t={t} />
          ))}
        </div>

        <div className="text-center text-xs text-[#464a4d] pt-4">
          DevProFlow Lumina Ecosystem © 2026
        </div>
      </div>
    </main>
  );
}
