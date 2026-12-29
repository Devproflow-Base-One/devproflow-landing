import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import LangSwitcher from '../../components/lang-switcher';
import { getT } from '../../lib/i18n';
import { ECOSYSTEM_STATS, EXTENSION_PIPELINE_CONCEPT_LABEL, PRODUCTS } from '../../lib/products';

export const metadata: Metadata = {
  title: 'About — Lumina Labs | DevProFlow',
  description:
    'A technology company building scalable web, mobile, and business platforms — spanning fintech, music, community, automotive, and more.',
};

const profileBase = {
  name: 'Lumina Labs',
  email: 'hello@devproflow.com',
  website: 'https://devproflow.com',
  legalName: 'Uji Bramita',
  legalId: 'NIB 1110260001499',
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
    items: ['Cloud Hosting', 'Edge Network', 'Container deployment'],
  },
  {
    category: 'Integrations',
    items: ['WhatsApp', 'Telegram', 'Discord', 'PayPal', 'Polygon'],
  },
  {
    category: 'Security',
    items: ['OWASP-aware', 'Privacy-conscious', 'OAuth/JWT', 'Security headers'],
  },
];

const projects = PRODUCTS.map((product) => ({
  name: product.name,
  description: product.description,
  tech: product.tech,
  status: product.statusLabel,
  publicStatus: product.publicStatus,
  url: product.url,
}));

const standards = [
  'OWASP-aware design',
  'Privacy-conscious data handling',
  'WCAG 2.2 target',
  'OAuth/JWT patterns',
  'Security headers',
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
    legalAddress: t.about.remote,
  };
  const stats = t.about.stats;
  const statValues = [
    String(ECOSYSTEM_STATS.totalProducts),
    EXTENSION_PIPELINE_CONCEPT_LABEL,
    String(ECOSYSTEM_STATS.categories),
    String(ECOSYSTEM_STATS.foundingYear),
  ];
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
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className="rounded-lg border border-[#292d30] bg-[#0a0a0c] p-4 text-center"
              >
                <div className="text-xs text-[#6e727a] font-mono-label uppercase tracking-wide">
                  {stat.label}
                </div>
                <div className="text-2xl font-semibold text-white mt-2">
                  {statValues[index] ?? stat.value}
                </div>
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
                href={project.url !== '#' && project.publicStatus !== 'restricted' ? project.url : undefined}
                target={project.url !== '#' && project.publicStatus !== 'restricted' ? '_blank' : undefined}
                rel={project.url !== '#' && project.publicStatus !== 'restricted' ? 'noopener noreferrer' : undefined}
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
                      project.publicStatus === 'live'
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
              {standards.map((standard) => (
                <span
                  key={standard}
                  className="text-xs px-3 py-1.5 rounded-full border border-[#292d30] text-[#a1a4a5]"
                >
                  {standard}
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
              <span className="text-white">{profile.legalName}</span> · {profile.legalId}
            </div>
          </div>
        </Section>

        <div className="text-center text-xs text-[#464a4d] pt-4">{t.about.copyright}</div>
      </div>
    </main>
  );
}
