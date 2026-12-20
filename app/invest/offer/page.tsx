import type { Metadata } from 'next';
import { Chip, InvestFooter, InvestNav, SectionHeading } from '../../../components/invest-shell';
import { getT } from '../../../lib/i18n';

export const metadata: Metadata = {
  title: 'Open Share — DevProFlow Lumina',
  description:
    'Open-share instruments for the DevProFlow ecosystem — ecosystem equity, per-product acquisition, revenue share and staged project equity. Process and FAQ.',
};

export default async function OfferPage() {
  const { t } = await getT();
  const o = t.offerPage;
  return (
    <main className="min-h-screen bg-black text-white">
      <div className="fixed inset-0 spotlight-halo opacity-20 pointer-events-none" />
      <InvestNav active="offer" />

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 hero-grid opacity-40" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[260px] rounded-full bg-[#9281f7]/8 blur-[150px]" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-20 pb-14 text-center">
          <div className="mb-6 animate-fade-in">
            <Chip>{o.chip}</Chip>
          </div>
          <h1 className="text-4xl sm:text-6xl font-serif-display tracking-tight mb-6 text-[#fcfdff] animate-fade-up">
            {o.heroA}
            <br />
            <span className="text-iris">{o.heroB}</span>
          </h1>
          <p
            className="text-base sm:text-xl text-[#a1a4a5] max-w-2xl mx-auto leading-relaxed animate-fade-up"
            style={{ animationDelay: '0.1s' }}
          >
            {o.heroSub}
          </p>
        </div>
      </section>

      {/* Instruments */}
      <section className="relative py-16 border-t border-[#292d30]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            index={o.instrumentsIndex}
            title={o.instrumentsTitle}
            accent={o.instrumentsAccent}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {o.instruments.map((ins) => (
              <div
                key={ins.name}
                className="rounded-lg border border-[#292d30] bg-[#0a0a0c] p-6 hover:border-[#3a3f44] transition-colors"
              >
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-base font-semibold text-white">{ins.name}</h3>
                  <span className="text-sm font-mono-label px-2 py-0.5 rounded-full border border-[#9281f7]/30 text-iris">
                    {ins.badge}
                  </span>
                </div>
                <div className="text-sm text-iris mb-3">{ins.for}</div>
                <p className="text-base text-[#a1a4a5] leading-relaxed mb-3">{ins.detail}</p>
                <p className="text-sm text-[#6e727a] leading-relaxed mb-4">{ins.upside}</p>
                <div className="border-t border-[#1a1d20] pt-3 text-sm font-mono-label text-[#464a4d]">
                  {ins.note}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="relative py-16 border-t border-[#292d30]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            index={o.processIndex}
            title={o.processTitle}
            accent={o.processAccent}
            sub={o.processSub}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {o.steps.map((s) => (
              <div key={s.n} className="rounded-lg border border-[#292d30] bg-[#0a0a0c] p-5">
                <div className="text-sm font-mono-label text-iris mb-3">{s.n}</div>
                <h3 className="text-base font-semibold text-white mb-2">{s.title}</h3>
                <p className="text-base text-[#a1a4a5] leading-relaxed">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="relative py-16 border-t border-[#292d30]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <SectionHeading index={o.faqIndex} title={o.faqTitle} accent={o.faqAccent} />
          <div className="space-y-3">
            {o.faqs.map((f) => (
              <div key={f.q} className="rounded-lg border border-[#292d30] bg-[#0a0a0c] p-5">
                <h3 className="text-base font-semibold text-white mb-2">{f.q}</h3>
                <p className="text-base text-[#a1a4a5] leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-16 border-t border-[#292d30]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-serif-display tracking-tight mb-4 text-[#fcfdff]">
            {o.ctaA} <span className="text-iris">{o.ctaB}</span>
          </h2>
          <p className="text-base text-[#a1a4a5] max-w-xl mx-auto mb-8">{o.ctaSub}</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="mailto:hello@devproflow.com?subject=Open%20share%20inquiry&body=Instrument%3A%20%0AAmount%20range%3A%20%0AName%20%2F%20entity%3A%20"
              className="btn-white-pill inline-flex items-center gap-2"
            >
              {o.btn1}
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
            <a href="/invest/model" className="btn-ghost inline-flex items-center gap-2">
              {o.btn2}
            </a>
          </div>
        </div>
      </section>

      <InvestFooter />
    </main>
  );
}
