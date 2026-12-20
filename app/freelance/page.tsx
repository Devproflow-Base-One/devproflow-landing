import type { Metadata } from 'next';
import LangSwitcher from '../../components/lang-switcher';
import { getT } from '../../lib/i18n';

export const metadata: Metadata = {
  title: 'Engineering Services — Automation, Integrations & Infrastructure | DevProFlow',
  description:
    'DevProFlow Studio delivers production-grade automation: business process automation, smart messaging integrations, cloud infrastructure engineering, and data pipelines. Remote-first, worldwide.',
};

export default async function FreelancePage() {
  const { t } = await getT();
  const capabilities = t.freelance.capabilities;
  const engagements = t.freelance.engagements;
  const process = t.freelance.process;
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
              {t.nav.capabilities}
            </a>
            <a href="#work" className="hover:text-white transition-colors">
              {t.nav.work}
            </a>
            <a href="#engage" className="hover:text-white transition-colors">
              {t.nav.engage}
            </a>
            <LangSwitcher compact />
          </div>
        </div>
      </nav>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
        {/* Hero */}
        <div className="text-center space-y-6 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#292d30] bg-[#0a0a0c] text-xs text-[#a1a4a5]">
            <span className="inline-block w-2 h-2 rounded-full bg-[#3ad389]" />
            <span className="font-mono-label">{t.freelance.badge}</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-serif-display text-white">
            {t.freelance.h1}
          </h1>
          <p className="text-lg sm:text-xl text-iris font-medium">
            {t.freelance.sub1}
          </p>
          <p className="text-sm sm:text-base text-[#a1a4a5] max-w-2xl mx-auto leading-relaxed">
            {t.freelance.sub2}
          </p>
        </div>

        {/* Capabilities */}
        <section id="capabilities" className="mt-20 scroll-mt-24">
          <div className="font-mono-label text-[#464a4d] uppercase tracking-[0.2em] text-xs">
            {t.freelance.capLabel}
          </div>
          <h2 className="text-3xl font-serif-display text-white mt-3">
            {t.freelance.capTitle}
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
            {t.freelance.workLabel}
          </div>
          <h2 className="text-3xl font-serif-display text-white mt-3">
            {t.freelance.workTitle}
          </h2>
          <p className="text-sm text-[#a1a4a5] mt-3 max-w-2xl">
            {t.freelance.workSub}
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
            {t.freelance.processLabel}
          </div>
          <h2 className="text-3xl font-serif-display text-white mt-3">
            {t.freelance.processTitle}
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
              {t.freelance.ctaTitle} <span className="text-iris">{t.freelance.ctaAccent}</span>
            </h2>
            <p className="text-sm sm:text-base text-[#a1a4a5] max-w-xl mx-auto mt-4 leading-relaxed">
              {t.freelance.ctaSub}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
              <a
                href="mailto:hello@devproflow.com?subject=Engineering%20engagement%20inquiry"
                className="btn-white-pill inline-flex items-center gap-2"
              >
                hello@devproflow.com
              </a>
              <a href="/products" className="btn-ghost inline-flex items-center gap-2">
                {t.freelance.ctaBtn}
              </a>
            </div>
            <div className="mt-8 text-xs text-[#6e727a] font-mono-label">
              {t.freelance.remote}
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
              {t.nav.about}
            </a>
            <a href="/products" className="hover:text-white transition-colors">
              {t.nav.products}
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
