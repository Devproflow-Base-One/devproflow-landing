import type { Metadata } from 'next';
import { Chip, InvestFooter, InvestNav, SectionHeading } from '../../components/invest-shell';
import { getT } from '../../lib/i18n';
import { ECOSYSTEM_STATS } from '../../lib/products';
import { INVEST_POOL_TOTALS } from '../../lib/invest-pool';

export const metadata: Metadata = {
  title: 'Invest — DevProFlow Lumina',
  description: `Investor relations for the DevProFlow ecosystem — ${ECOSYSTEM_STATS.totalProducts} products using shared platform foundations. Thesis, revenue surfaces and open-share options.`,
};

export default async function InvestPage() {
  const { t } = await getT();
  const investStatValues = [
    String(ECOSYSTEM_STATS.totalProducts),
    String(ECOSYSTEM_STATS.publicLive),
    String(INVEST_POOL_TOTALS.surfaceCount),
    String(ECOSYSTEM_STATS.categories),
  ];
  return (
    <main className="min-h-screen bg-black text-white">
      <div className="fixed inset-0 spotlight-halo opacity-20 pointer-events-none" />
      <InvestNav active="invest" />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 hero-grid opacity-40" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[260px] rounded-full bg-[#9281f7]/8 blur-[150px]" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-24 pb-16 text-center">
          <div className="mb-6 animate-fade-in">
            <Chip>{t.invest.chip}</Chip>
          </div>
          <h1 className="text-4xl sm:text-6xl font-serif-display tracking-tight mb-6 text-[#fcfdff] animate-fade-up">
            {t.invest.h1a}
            <br />
            <span className="text-iris">{t.invest.h1b}</span>
          </h1>
          <p
            className="text-base sm:text-xl text-[#a1a4a5] max-w-2xl mx-auto leading-relaxed mb-10 animate-fade-up"
            style={{ animationDelay: '0.1s' }}
          >
            {t.invest.sub}
          </p>
          <div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up"
            style={{ animationDelay: '0.2s' }}
          >
            <a href="/invest/model" className="btn-white-pill inline-flex items-center gap-2">
              {t.invest.ctaModel}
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
            <a href="/invest/offer" className="btn-ghost inline-flex items-center gap-2">
              {t.invest.ctaOffer}
            </a>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-14 max-w-3xl mx-auto">
            {t.invest.stats.map((s, index) => (
              <div key={s.label} className="flex flex-col items-center text-center">
                <div className="text-3xl sm:text-4xl font-bold text-white leading-none">
                  {investStatValues[index] ?? s.value}
                </div>
                <div className="text-sm text-[#a1a4a5] mt-2 leading-tight min-h-[2.5rem] flex items-start justify-center">
                  {s.label}
                </div>
                <div className="text-xs text-[#464a4d] mt-1 font-mono-label leading-snug">
                  {s.sub}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Thesis */}
      <section className="relative py-20 border-t border-[#292d30]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            index={t.invest.thesis.index}
            title={t.invest.thesis.title}
            accent={t.invest.thesis.accent}
            sub={t.invest.thesis.sub}
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {t.invest.thesis.items.map((item) => (
              <div
                key={item.title}
                className="rounded-lg border border-[#292d30] bg-[#0a0a0c] p-6 hover:border-[#3a3f44] transition-colors"
              >
                <div className="text-sm font-mono-label uppercase tracking-[0.2em] text-iris mb-3">
                  {item.tag}
                </div>
                <h3 className="text-base font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-base text-[#a1a4a5] leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Revenue engines */}
      <section className="relative py-20 border-t border-[#292d30]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            index={t.invest.engines.index}
            title={t.invest.engines.title}
            accent={t.invest.engines.accent}
            sub={t.invest.engines.sub}
          />
          <div className="space-y-3">
            {t.invest.engines.items.map((e, i) => (
              <div
                key={e.surface}
                className="rounded-lg border border-[#292d30] bg-[#0a0a0c] p-5 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6"
              >
                <div className="flex items-center gap-3 sm:w-48 flex-shrink-0">
                  <span className="text-sm font-mono-label text-[#464a4d]">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="text-base font-semibold text-white">{e.surface}</h3>
                </div>
                <p className="text-base text-[#a1a4a5] leading-relaxed flex-1">{e.detail}</p>
                <div className="text-sm font-mono-label text-[#3ad389] sm:text-right flex-shrink-0">
                  {e.state}
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <a
              href="/invest/model"
              className="btn-ghost inline-flex items-center gap-2 text-sm"
            >
              {t.invest.engines.more}
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* Moats */}
      <section className="relative py-20 border-t border-[#292d30]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            index={t.invest.moats.index}
            title={t.invest.moats.title}
            accent={t.invest.moats.accent}
            sub={t.invest.moats.sub}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {t.invest.moats.items.map((m) => (
              <div
                key={m.title}
                className="rounded-lg border border-[#292d30] bg-[#0a0a0c] p-6"
              >
                <h3 className="text-base font-semibold text-white mb-2">{m.title}</h3>
                <p className="text-base text-[#a1a4a5] leading-relaxed">{m.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Transparency boundary */}
      <section className="relative py-20 border-t border-[#292d30]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            index={t.invest.transparency.index}
            title={t.invest.transparency.title}
            accent={t.invest.transparency.accent}
            sub={t.invest.transparency.sub}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-lg border border-[#1f4d38] bg-[#0a0f0c] p-6">
              <div className="text-sm font-mono-label uppercase tracking-[0.2em] text-[#3ad389] mb-4">
                {t.invest.transparency.publicTitle}
              </div>
              <ul className="space-y-2.5 text-base text-[#a1a4a5]">
                {t.invest.transparency.publicItems.map((i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-1 inline-block h-1 w-1 rounded-full bg-[#3ad389]" />
                    {i}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-lg border border-[#292d30] bg-[#0a0a0c] p-6">
              <div className="text-sm font-mono-label uppercase tracking-[0.2em] text-iris mb-4">
                {t.invest.transparency.ndaTitle}
              </div>
              <ul className="space-y-2.5 text-base text-[#a1a4a5]">
                {t.invest.transparency.ndaItems.map((i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-1 inline-block h-1 w-1 rounded-full bg-iris" />
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-20 border-t border-[#292d30]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-serif-display tracking-tight mb-4 text-[#fcfdff]">
            {t.invest.cta.h2a} <span className="text-iris">{t.invest.cta.h2b}</span>
          </h2>
          <p className="text-base text-[#a1a4a5] max-w-xl mx-auto mb-8">
            {t.invest.cta.sub}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="mailto:hello@devproflow.com?subject=Investor%20data%20room%20request&body=Instrument%20of%20interest%3A%20%0AAmount%20range%3A%20%0AName%20%2F%20entity%3A%20"
              className="btn-white-pill inline-flex items-center gap-2"
            >
              {t.invest.cta.btn1}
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
            <a href="/invest/offer" className="btn-ghost inline-flex items-center gap-2">
              {t.invest.cta.btn2}
            </a>
          </div>
        </div>
      </section>

      <InvestFooter />
    </main>
  );
}
