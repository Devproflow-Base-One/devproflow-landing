import type { Metadata } from 'next';
import { Chip, InvestFooter, InvestNav, SectionHeading } from '../../../components/invest-shell';
import { getT } from '../../../lib/i18n';

export const metadata: Metadata = {
  title: 'Revenue Model — DevProFlow Lumina',
  description:
    'Revenue architecture of the DevProFlow ecosystem — per-product monetization surfaces with published pricing, plus illustrative 12-month scenarios.',
};

export default async function ModelPage() {
  const { t } = await getT();
  const m = t.modelPage;
  return (
    <main className="min-h-screen bg-black text-white">
      <div className="fixed inset-0 spotlight-halo opacity-20 pointer-events-none" />
      <InvestNav active="model" />

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 hero-grid opacity-40" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-20 pb-14 text-center">
          <div className="mb-6 animate-fade-in">
            <Chip>{m.chip}</Chip>
          </div>
          <h1 className="text-4xl sm:text-6xl font-serif-display tracking-tight mb-6 text-[#fcfdff] animate-fade-up">
            {m.heroA}
            <br />
            <span className="text-iris">{m.heroB}</span>
          </h1>
          <p
            className="text-base sm:text-xl text-[#a1a4a5] max-w-2xl mx-auto leading-relaxed animate-fade-up"
            style={{ animationDelay: '0.1s' }}
          >
            {m.heroSubA}
            <span className="text-[#3ad389]">{m.heroSubEligible}</span>
            {m.heroSubB}
          </p>
        </div>
      </section>

      {/* Surface map */}
      <section className="relative py-16 border-t border-[#292d30]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading index={m.mapIndex} title={m.mapTitle} accent={m.mapAccent} />
          <div className="space-y-3">
            {m.surfaces.map((s) => (
              <a
                key={s.product}
                href={s.url}
                target={s.url.startsWith('/') ? undefined : '_blank'}
                rel={s.url.startsWith('/') ? undefined : 'noopener noreferrer'}
                className="block rounded-lg border border-[#292d30] bg-[#0a0a0c] p-5 hover:border-[#3a3f44] transition-colors group"
              >
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
                  <div className="sm:w-44 flex-shrink-0">
                    <span className="text-base font-semibold text-white group-hover:text-iris transition-colors">
                      {s.product}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-base text-white">{s.surface}</div>
                    <div className="text-sm text-[#6e727a] leading-relaxed mt-1">{s.pricing}</div>
                  </div>
                  <div className="flex-shrink-0 sm:text-right space-y-1">
                    <div className="inline-block text-sm font-mono-label px-2 py-0.5 rounded-full border border-[#3ad389]/30 bg-[#3ad389]/10 text-[#3ad389]">
                      {m.poolBadge}
                    </div>
                    <div className="text-sm font-mono-label text-[#3ad389]">{s.state}</div>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Scenarios */}
      <section className="relative py-16 border-t border-[#292d30]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            index={m.scenIndex}
            title={m.scenTitle}
            accent={m.scenAccent}
            sub={m.scenSub}
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {m.scenarios.map((s, i) => (
              <div
                key={s.name}
                className={`rounded-lg border p-6 ${
                  i === 1
                    ? 'border-[#9281f7]/30 bg-[#0d0b14]'
                    : 'border-[#292d30] bg-[#0a0a0c]'
                }`}
              >
                <div className="text-sm font-mono-label uppercase tracking-[0.2em] text-[#6e727a] mb-3">
                  {s.name}
                </div>
                <div className="text-3xl font-bold text-white mb-2">{s.mrr}</div>
                <p className="text-base text-[#a1a4a5] leading-relaxed mb-4">{s.premise}</p>
                <div className="border-t border-[#292d30] pt-3 text-sm font-mono-label text-[#6e727a] leading-relaxed">
                  {s.drivers}
                </div>
              </div>
            ))}
          </div>
          <p className="text-center text-sm font-mono-label text-[#464a4d] mt-6">
            {m.scenFootA}{' '}
            <a href="/invest/projection" className="text-iris hover:text-white transition-colors">
              /invest/projection
            </a>
            .
          </p>
        </div>
      </section>

      {/* Levers */}
      <section className="relative py-16 border-t border-[#292d30]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading index={m.leversIndex} title={m.leversTitle} accent={m.leversAccent} />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {m.levers.map((l) => (
              <div key={l.title} className="rounded-lg border border-[#292d30] bg-[#0a0a0c] p-6">
                <h3 className="text-base font-semibold text-white mb-2">{l.title}</h3>
                <p className="text-base text-[#a1a4a5] leading-relaxed">{l.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-16 border-t border-[#292d30]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-serif-display tracking-tight mb-4 text-[#fcfdff]">
            {m.ctaA} <span className="text-iris">{m.ctaB}</span>
          </h2>
          <p className="text-base text-[#a1a4a5] max-w-xl mx-auto mb-8">{m.ctaSub}</p>
          <a href="/invest/offer" className="btn-white-pill inline-flex items-center gap-2">
            {m.btn}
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
        </div>
      </section>

      <InvestFooter />
    </main>
  );
}
