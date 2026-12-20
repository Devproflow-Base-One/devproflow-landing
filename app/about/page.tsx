import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import LangSwitcher from '../../components/lang-switcher';
import { getT } from '../../lib/i18n';

export const metadata: Metadata = {
  title: 'About — Lumina Labs | DevProFlow',
  description:
    'A technology enterprise building scalable web, mobile, and enterprise platforms — spanning fintech, music, community, automotive, and more.',
};

const profileBase = {
  name: 'Lumina Labs',
  email: 'hello@devproflow.com',
  website: 'https://devproflow.com',
  legalName: 'Lumina Labs',
};

const skillsBase = [
  {
    category: 'Web, Mobile & SaaS',
    items: ['Web Apps', 'Mobile Apps', 'Desktop Apps', 'CRM', 'Subscriptions', 'Multi-tenant'],
  },
  {
    category: 'Data',
    items: ['Database', 'Analytics', 'Real-time Data'],
  },
  {
    category: 'Cloud & Infra',
    items: ['Cloud Hosting', 'Edge Network', 'Auto-scaling'],
  },
  {
    category: 'Integrations',
    items: ['WhatsApp', 'Telegram', 'Discord', 'PayPal', 'Polygon'],
  },
  {
    category: 'Security',
    items: ['GDPR', 'SOC 2', 'OAuth', 'JWT'],
  },
];

const projects = [
  {
    name: 'Lumina MarktBit',
    description:
      'Real-time signal dashboard for crypto and global stocks. Get alerts, track trends, and make informed decisions.',
    tech: ['Real-Time Dashboard', 'Multi-Market', 'Alert System'],
    status: 'Deployed',
    url: 'https://marktbit.devproflow.com',
  },
  {
    name: 'Chrome Extension Factory',
    description:
      '300+ browser extensions to boost productivity, research, writing, and learning. Tools for students, professionals, and creators.',
    tech: ['300+ Products', '8 Categories', 'Productivity Tools'],
    status: '97% Complete',
    url: '/coming-soon?name=Chrome+Extension+Factory',
  },
  {
    name: 'Lumina PDF Studio',
    description:
      'Full-featured PDF editor — view, annotate, forms, signatures, redaction and OCR, in the browser.',
    tech: ['PDFium WASM', 'Tauri Desktop', 'OCR'],
    status: 'Deployed',
    url: 'https://pdfstudio.devproflow.com',
  },
  {
    name: 'Mosquemu',
    description:
      'Mosque management platform serving a global network — prayer schedules, events, and announcements in one place. Available in 14 languages.',
    tech: ['Web + Mobile', 'Multi-Language', 'Prayer Schedule'],
    status: 'Deployed',
    url: 'https://mosquemu.devproflow.com',
  },
  {
    name: 'DriveX Pro',
    description:
      'Enterprise automotive ecosystem — B2C marketplace, B2B fleet management, autocare service and marketing engine.',
    tech: ['Multi-App Ecosystem', 'B2C + B2B', 'Marketing Engine'],
    status: '85% Complete',
    url: '/coming-soon?name=DriveX+Pro',
  },
  {
    name: 'Live Speak',
    description:
      'Voice cloning and streaming platform. Create realistic voice clones and stream in real-time across desktop, mobile, and browser.',
    tech: ['Voice Cloning', 'Desktop + Mobile', 'Real-Time Streaming'],
    status: 'On Hold',
    url: '/coming-soon?name=Live+Speak',
  },
  {
    name: 'Auto Life Diary',
    description:
      'Smart journaling app that automatically captures and organizes your daily activities. Your life, documented effortlessly.',
    tech: ['Smart Journaling', 'Auto-Capture', 'Pattern Recognition'],
    status: 'Early Stage',
    url: '/coming-soon?name=Auto+Life+Diary',
  },
  {
    name: 'AuroraToday',
    description:
      'Bilingual EN/ES local platform for Aurora, Colorado. Events, jobs, businesses, real estate, multicultural food, and community forum.',
    tech: ['Bilingual EN/ES', 'Local News', 'Job Board'],
    status: 'Deployed',
    url: 'https://auroratoday.devproflow.com',
  },
  {
    name: 'ASEAN Bakery',
    description:
      'Modern artisan bakery with ASEAN heritage and Colorado flair. Ghost-kitchen + pop-up model with smart ordering and loyalty program.',
    tech: ['Smart Ordering', 'Loyalty Program', 'Supabase'],
    status: 'Deployed',
    url: 'https://asean-bakery.devproflow.com',
  },
  {
    name: 'ASEAN Sportainment',
    description:
      'Premier social-sports hub with padel, pickleball, food court, VIP billiards, karaoke, and golf simulators. B2B lead generation engine included.',
    tech: ['Booking System', 'B2B Lead Gen', 'Membership'],
    status: 'Deployed',
    url: 'https://asean-sportainment.devproflow.com',
  },
  {
    name: 'PayBridge',
    description:
      'Top-up PayPal, withdraw to bank, and pay CC-only subscriptions without a credit card. Local bank, VA, and e-wallet rails supported.',
    tech: ['PayPal API', 'Local Rails', 'E-Wallet'],
    status: 'Deployed',
    url: 'https://paybridge.devproflow.com',
  },
  {
    name: 'Lumina Webmail',
    description:
      'Gmail-like self-hosted webmail with Postfix, Dovecot, and Next.js. Full IMAP/SMTP support with dark mode and label management.',
    tech: ['Postfix', 'Dovecot', 'IMAP/SMTP'],
    status: 'Deployed',
    url: 'https://webmail.devproflow.com',
  },
  {
    name: 'Lumina NutriGo',
    description:
      'Client deployment for a Southeast Asian nutrition program — meal planning on national data (AKG/TKPI), consumer app, B2B vendor portal, nutrition engine.',
    tech: ['Meal Planning', 'B2B Portal', 'Smart Assistant'],
    status: 'Deployed',
    url: 'https://nutrigo.devproflow.com',
  },
  {
    name: 'The Calastia Terrace',
    description:
      'Exclusive housing showcase with mini CRM, auto-campaign, virtual tour, unit comparison, mortgage simulator, and smart chat.',
    tech: ['Mini CRM', 'Virtual Tour', 'Smart Chat'],
    status: 'Deployed',
    url: 'https://calastia.devproflow.com',
  },
  {
    name: 'ArtistForge',
    description:
      'Deploy-ready artist-site engine — swap one profile config to launch a new artist. Automated content, brand-deal radar, gig booking, fan club, Polygon copyright.',
    tech: ['Smart Automation', 'Booking', 'Polygon'],
    status: 'Deployed',
    url: 'https://artistforge.devproflow.com',
  },
  {
    name: 'LuminaFlix',
    description: 'Enterprise movie & TV series streaming platform.',
    tech: ['Streaming', 'Catalog', 'Next.js'],
    status: 'Deployed',
    url: 'https://luminaflix.devproflow.com',
  },
  {
    name: 'SewaGo',
    description:
      'Enterprise car rental platform with customer web app, admin dashboard, partner portal, and API.',
    tech: ['Booking', 'Fleet Admin', 'Partner Portal'],
    status: 'In Development',
    url: '/coming-soon?name=SewaGo',
  },
  {
    name: 'Lumina Urban Pit Stop',
    description:
      'Coffee & lifestyle hub concept — urban recharge points built around seven human needs.',
    tech: ['Lifestyle Hub', 'Community', 'Enterprise API'],
    status: 'In Development',
    url: '/coming-soon?name=Urban+Pit+Stop',
  },
  {
    name: 'Siteplan Revenue',
    description:
      'Browser-based 2D siteplan editor with a real Excel cashflow engine — multi-site zoning, public parcel overlays, and revenue simulation for property developers.',
    tech: ['Canvas Editor', 'Excel Engine', 'Geo Overlays'],
    status: 'Deployed',
    url: 'https://siteplan-revenue.devproflow.com',
  },
  {
    name: 'GoodsBooks',
    description:
      'Inventory layer for restaurants — anti-negative stock ledger, POS demand forecast, count variance and procurement QC. Runs above existing POS.',
    tech: ['Stock Ledger', 'POS Sync', 'Forecasting'],
    status: 'Deployed',
    url: 'https://goodsbooks.devproflow.com',
  },
  {
    name: 'Aman Cafe',
    description:
      'Cafe & restaurant platform — digital menu, QR/WhatsApp ordering, reservations and admin suite. Live client deployment.',
    tech: ['Digital Menu', 'QR Ordering', 'Reservations'],
    status: 'Deployed',
    url: 'https://aman-cafe.devproflow.com',
  },
  {
    name: 'Lumina MusicVerse',
    description:
      'Automated music marketplace — dual-engine smart system, provider-chained generation, event-driven architecture.',
    tech: ['Dual-Engine', 'Prisma', 'Event-Driven'],
    status: 'In Development',
    url: '/coming-soon?name=Lumina+MusicVerse',
  },
  {
    name: 'Lumina Caelum',
    description:
      'Enterprise CRM product line — marketing surface plus API, admin, portal and replica components on the shared core.',
    tech: ['Next.js 15', 'Multi-App', 'Enterprise'],
    status: 'Early Stage',
    url: '/coming-soon?name=Lumina+Caelum',
  },
];

const certifications = [
  'ISO/IEC 27001',
  'OWASP Top 10',
  'GDPR',
  'SOC 2',
  'HIPAA',
  'PCI-DSS',
  'WCAG 2.2',
  'OAuth 2.1',
  'JWT',
];

function Section({
  id,
  title,
  description,
  children,
}: {
  id: string;
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="mb-16 scroll-mt-24">
      <div className="mb-6">
        <div className="font-mono-label text-[#464a4d] uppercase tracking-[0.2em]">
          section.{id}
        </div>
        <h2 className="text-3xl font-serif-display text-white mt-3">{title}</h2>
        {description && <p className="text-sm text-[#a1a4a5] mt-2 max-w-3xl">{description}</p>}
      </div>
      {children}
    </section>
  );
}

export default async function AboutPage() {
  const { t } = await getT();
  const profile = {
    ...profileBase,
    title: t.about.title,
    tagline: t.about.tagline,
    legalId: t.about.regEntity,
    legalAddress: t.about.remote,
  };
  const stats = t.about.stats;
  const skills = skillsBase;
  return (
    <main className="min-h-screen bg-black text-white">
      <div className="fixed inset-0 spotlight-halo opacity-20 pointer-events-none" />

      <nav className="relative z-10 border-b border-[#292d30] bg-black/80 backdrop-blur-xl sticky top-0">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <a
            href="/"
            className="text-sm font-semibold text-white hover:text-iris transition-colors"
          >
            ← DevProFlow
          </a>
          <div className="flex items-center gap-4 text-xs text-[#a1a4a5]">
            <a href="/products" className="hover:text-white transition-colors">
              {t.nav.products}
            </a>
            <a href="#capabilities" className="hover:text-white transition-colors">
              {t.nav.capabilities}
            </a>
            <a href="#projects" className="hover:text-white transition-colors">
              {t.nav.projects}
            </a>
            <a href="#standards" className="hover:text-white transition-colors">
              {t.nav.standards}
            </a>
            <a href="#contact" className="hover:text-white transition-colors">
              {t.nav.contact}
            </a>
            <LangSwitcher compact />
          </div>
        </div>
      </nav>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 py-16 space-y-16">
        <div className="text-center space-y-6 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#292d30] bg-[#0a0a0c] text-xs text-[#a1a4a5]">
            {t.about.badge}
          </div>
          <h1 className="text-4xl sm:text-5xl font-serif-display text-white">{profile.name}</h1>
          <p className="text-lg text-[#a1a4a5]">{profile.title}</p>
          <p className="text-sm text-[#a1a4a5] max-w-3xl mx-auto leading-relaxed">
            {profile.tagline}
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-lg border border-[#292d30] bg-[#0a0a0c] p-4 text-center"
              >
                <div className="text-xs text-[#6e727a] font-mono-label uppercase tracking-wide">
                  {stat.label}
                </div>
                <div className="text-2xl font-semibold text-white mt-2">{stat.value}</div>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-xs text-[#a1a4a5]">
            <div className="rounded-full border border-[#292d30] px-4 py-2 flex items-center gap-2">
              <span className="font-mono-label">{t.about.email}</span>
              <a
                href={`mailto:${profile.email}`}
                className="text-white hover:text-iris transition-colors"
              >
                {profile.email}
              </a>
            </div>
          </div>
        </div>

        <Section
          id="about"
          title={t.about.aboutTitle}
          description={t.about.aboutDesc}
        >
          <div className="space-y-4 text-sm text-[#a1a4a5] leading-relaxed">
            <p>{t.about.aboutP1}</p>
            <p>{t.about.aboutP2}</p>
            <p>{t.about.aboutP3}</p>
          </div>
        </Section>

        <Section
          id="capabilities"
          title={t.about.capTitle}
          description={t.about.capDesc}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {skills.map((skill) => (
              <div key={skill.category} className="py-2">
                <h3 className="text-sm font-semibold text-iris mb-3">{skill.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {skill.items.map((item) => (
                    <span
                      key={item}
                      className="text-xs px-2.5 py-1 rounded-full border border-[#292d30] text-[#a1a4a5]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section
          id="projects"
          title={t.about.projTitle}
          description={t.about.projDesc}
        >
          <div className="grid grid-cols-1 gap-4">
            {projects.map((project) => (
              <a
                key={project.name}
                href={project.url}
                target={project.url !== '#' ? '_blank' : undefined}
                rel={project.url !== '#' ? 'noopener noreferrer' : undefined}
                className="group rounded-lg border border-[#292d30] bg-[#0a0a0c] p-5 hover:border-[#3a3f44] transition-all"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="text-[11px] text-[#6e727a] font-mono-label">
                      {project.tech.slice(0, 2).join(' · ')}
                    </div>
                    <h3 className="text-base font-semibold text-white group-hover:text-iris transition-colors">
                      {project.name}
                    </h3>
                  </div>
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded-full font-mono-label ${
                      project.status === 'Deployed' ||
                      project.status === '100% Complete' ||
                      project.status === 'Production Ready'
                        ? 'bg-[#3ad389]/10 text-[#3ad389] border border-[#3ad389]/20'
                        : 'bg-[#ffca16]/10 text-[#ffca16] border border-[#ffca16]/20'
                    }`}
                  >
                    {project.status}
                  </span>
                </div>
                <p className="text-sm text-[#a1a4a5] leading-relaxed mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-[10px] px-2 py-0.5 rounded border border-[#292d30] text-[#6e727a]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </a>
            ))}
          </div>
        </Section>

        <Section
          id="standards"
          title={t.about.stdTitle}
          description={t.about.stdDesc}
        >
          <div className="py-2">
            <p className="text-sm text-[#a1a4a5] mb-4">{t.about.stdP}</p>
            <div className="flex flex-wrap gap-2">
              {certifications.map((cert) => (
                <span
                  key={cert}
                  className="text-xs px-3 py-1.5 rounded-full border border-[#292d30] text-[#a1a4a5]"
                >
                  {cert}
                </span>
              ))}
            </div>
          </div>
        </Section>

        <Section
          id="contact"
          title={t.about.contactTitle}
          description={t.about.contactDesc}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-3 rounded-lg border border-[#292d30] bg-[#0a0a0c] p-4 hover:border-[#3a3f44] transition-colors"
            >
              <svg
                className="w-5 h-5 text-iris"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                />
              </svg>
              <div>
                <div className="text-xs text-[#6e727a]">Email</div>
                <div className="text-sm text-white">{profile.email}</div>
              </div>
            </a>

            <a
              href={profile.website}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-lg border border-[#292d30] bg-[#0a0a0c] p-4 hover:border-[#3a3f44] transition-colors"
            >
              <svg
                className="w-5 h-5 text-iris"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 21a9 9 0 100-18 9 9 0 000 18zm0 0l3-3m-3 3l-3-3m3-9l3 3m-3-3l-3 3"
                />
              </svg>
              <div>
                <div className="text-xs text-[#6e727a]">Website</div>
                <div className="text-sm text-white">{profile.website.replace('https://', '')}</div>
              </div>
            </a>
          </div>
          <div className="mt-4 rounded-lg border border-[#292d30] bg-[#0a0a0c] p-4 text-xs text-[#6e727a] leading-relaxed">
            <div className="text-sm font-bold text-white mb-1">{t.about.legalEntity}</div>
            <div>
              {profile.name} {t.about.operatedBy}{' '}
              <span className="text-white">{profile.legalName}</span> ({profile.legalId}).
            </div>
            <div>{profile.legalAddress}</div>
          </div>
        </Section>

        <div className="text-center text-xs text-[#464a4d] pt-4">{t.about.copyright}</div>
      </div>
    </main>
  );
}
