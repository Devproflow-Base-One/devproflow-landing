import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Engineering Services — Automation, Integrations & Infrastructure | DevProFlow',
  description:
    'DevProFlow Studio delivers production-grade automation: business process automation, smart messaging integrations, cloud infrastructure engineering, and data pipelines. Remote-first, worldwide.',
};

const capabilities = [
  {
    title: 'Business Process Automation',
    desc: 'End-to-end workflow automation that removes recurring manual work — orchestrated pipelines with monitoring, retry semantics and audit trails.',
    items: ['n8n / Make / Zapier', 'Python services', 'Event-driven pipelines', 'Third-party API integration'],
  },
  {
    title: 'Smart Messaging & Chatbots',
    desc: 'Production chatbot systems on Telegram and WhatsApp with real backends — order intake, knowledge-base answers, approval flows and human handoff.',
    items: ['Telegram & WhatsApp', 'Chat engine integration', 'Approval workflows', 'CRM handoff'],
  },
  {
    title: 'Cloud & Infrastructure Engineering',
    desc: 'Server provisioning, containerized deployments, reverse proxy and TLS, observability and backup strategy — delivered with documentation and handover.',
    items: ['Docker & Compose', 'Reverse proxy & TLS', 'CI/CD', 'Monitoring & alerting'],
  },
  {
    title: 'Data Engineering & Web Intelligence',
    desc: 'Reliable data acquisition and enrichment pipelines — browser automation, scheduled collectors, deduplication and delivery to your warehouse or sheets.',
    items: ['Browser automation', 'Scheduled collectors', 'Deduplication & QA', 'Warehouse delivery'],
  },
];

const engagements = [
  {
    name: 'Operations Automation Platform',
    detail:
      'A distributed worker platform processing queued tasks around the clock — scheduled jobs, mail ingestion and health monitoring with automatic recovery and per-task audit logs.',
    tags: ['Workers', 'Queues', 'Observability', 'Containers'],
  },
  {
    name: 'Managed Browser Automation',
    detail:
      'A controlled browser automation layer for long-running web workflows — data collection, form processes and regression testing — with persistent sessions and artifact evidence per run.',
    tags: ['Browser automation', 'Session management', 'Evidence artifacts'],
  },
  {
    name: 'Messaging & Approval Bridge',
    detail:
      'Self-hosted communications layer unifying email processing, event-driven alerts and human approval flows across messaging channels.',
    tags: ['Email processing', 'Event webhooks', 'Approval flows'],
  },
  {
    name: 'Content & Asset Pipelines',
    detail:
      'Dedup-aware production pipelines delivering thousands of QA-checked assets — ledgers, retry/resume semantics and destination-aware rate limits.',
    tags: ['Postgres', 'Deduplication', 'Retry semantics', 'Rate limiting'],
  },
];

const process = [
  { step: '01', title: 'Discovery call', desc: 'We map the workflow that costs your team hours — inputs, systems, edge cases.' },
  { step: '02', title: 'Fixed-scope proposal', desc: 'Written scope, milestones, price and timeline. No surprises, no hourly drift.' },
  { step: '03', title: 'Build & operate', desc: 'Delivered running in production — monitored, documented, with a handover session.' },
  { step: '04', title: 'Retainer (optional)', desc: 'Ongoing operation, iteration and support under a monthly agreement.' },
];

export default function FreelancePage() {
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
            <a href="#capabilities" className="hover:text-white transition-colors">
              Capabilities
            </a>
            <a href="#work" className="hover:text-white transition-colors">
              Work
            </a>
            <a href="#engage" className="hover:text-white transition-colors">
              Engage
            </a>
          </div>
        </div>
      </nav>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
        {/* Hero */}
        <div className="text-center space-y-6 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#292d30] bg-[#0a0a0c] text-xs text-[#a1a4a5]">
            <span className="inline-block w-2 h-2 rounded-full bg-[#3ad389]" />
            <span className="font-mono-label">accepting engagements</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-serif-display text-white">
            Engineering Services
          </h1>
          <p className="text-lg sm:text-xl text-iris font-medium">
            Automation, integrations & infrastructure — delivered to production
          </p>
          <p className="text-sm sm:text-base text-[#a1a4a5] max-w-2xl mx-auto leading-relaxed">
            DevProFlow Studio is the services arm of Lumina Labs — the same engineering
            behind a live ecosystem of 18 products. We design, deploy and operate
            automation that keeps running after handover.
          </p>
        </div>

        {/* Capabilities */}
        <section id="capabilities" className="mt-20 scroll-mt-24">
          <div className="font-mono-label text-[#464a4d] uppercase tracking-[0.2em] text-xs">
            capabilities
          </div>
          <h2 className="text-3xl font-serif-display text-white mt-3">
            What we deliver
          </h2>
          <div className="grid md:grid-cols-2 gap-4 mt-8">
            {capabilities.map((s) => (
              <div
                key={s.title}
                className="rounded-lg border border-[#292d30] bg-[#0a0a0c] p-6 hover:border-[#3a3f44] transition-all"
              >
                <h3 className="text-base font-semibold text-white">{s.title}</h3>
                <p className="text-sm text-[#a1a4a5] mt-2 leading-relaxed">{s.desc}</p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {s.items.map((i) => (
                    <span
                      key={i}
                      className="text-xs px-2.5 py-1 rounded-full border border-[#292d30] text-[#a1a4a5]"
                    >
                      {i}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Work */}
        <section id="work" className="mt-20 scroll-mt-24">
          <div className="font-mono-label text-[#464a4d] uppercase tracking-[0.2em] text-xs">
            selected work
          </div>
          <h2 className="text-3xl font-serif-display text-white mt-3">
            Systems in production
          </h2>
          <p className="text-sm text-[#a1a4a5] mt-3 max-w-2xl">
            A sample of platforms we designed, deployed and continue to operate.
          </p>
          <div className="grid md:grid-cols-2 gap-4 mt-8">
            {engagements.map((s) => (
              <div
                key={s.name}
                className="rounded-lg border border-[#292d30] bg-[#0a0a0c] p-6"
              >
                <h3 className="text-base font-semibold text-white">{s.name}</h3>
                <p className="text-sm text-[#a1a4a5] mt-2 leading-relaxed">{s.detail}</p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {s.tags.map((t) => (
                    <span
                      key={t}
                      className="text-[11px] px-2 py-0.5 rounded-full bg-[#9281f7]/10 text-iris border border-[#9281f7]/20 font-mono-label"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Process */}
        <section className="mt-20">
          <div className="font-mono-label text-[#464a4d] uppercase tracking-[0.2em] text-xs">
            how we engage
          </div>
          <h2 className="text-3xl font-serif-display text-white mt-3">
            A fixed-scope process
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
            {process.map((p) => (
              <div
                key={p.step}
                className="rounded-lg border border-[#292d30] bg-[#0a0a0c] p-5"
              >
                <div className="font-mono-label text-iris text-xs">{p.step}</div>
                <h3 className="text-sm font-semibold text-white mt-2">{p.title}</h3>
                <p className="text-xs text-[#a1a4a5] mt-2 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="engage" className="mt-20 scroll-mt-24">
          <div className="rounded-lg border border-[#292d30] bg-[#0a0a0c] p-10 sm:p-14 text-center">
            <h2 className="text-3xl sm:text-4xl font-serif-display text-white">
              Start an <span className="text-iris">engagement</span>
            </h2>
            <p className="text-sm sm:text-base text-[#a1a4a5] max-w-xl mx-auto mt-4 leading-relaxed">
              Describe the workflow or system you need. We reply within one business
              day with a concrete scope, price and timeline.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
              <a
                href="mailto:hello@devproflow.com?subject=Engineering%20engagement%20inquiry"
                className="btn-white-pill inline-flex items-center gap-2"
              >
                hello@devproflow.com
              </a>
              <a href="/products" className="btn-ghost inline-flex items-center gap-2">
                Explore the ecosystem
              </a>
            </div>
            <div className="mt-8 text-xs text-[#6e727a] font-mono-label">
              Remote-first · Worldwide delivery
            </div>
          </div>
        </section>
      </div>

      <footer className="relative border-t border-[#292d30] py-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-[#464a4d]">
            © 2026 Lumina Labs ·{' '}
            <a href="/" className="hover:text-white transition-colors">
              devproflow.com
            </a>
          </div>
          <div className="flex items-center gap-5 text-xs text-[#6e727a]">
            <a href="/about" className="hover:text-white transition-colors">
              About
            </a>
            <a href="/products" className="hover:text-white transition-colors">
              Products
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
