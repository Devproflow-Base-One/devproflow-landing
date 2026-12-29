import type { Metadata } from 'next';
import { Chip, InvestFooter, InvestNav, SectionHeading } from '../../../components/invest-shell';
import { getT } from '../../../lib/i18n';
import { INVEST_POOL_BY_KEY, INVEST_POOL_TOTALS, LONG_TAIL_PROJECTION } from '../../../lib/invest-pool';

export const metadata: Metadata = {
  title: '12-Month Projection — DevProFlow Lumina',
  description:
    'Three scenario income models for the DevProFlow ecosystem — subscriptions, ads-only, and combined — plus a per-product open-share calculator. Anchored to cited market data where available, with full disclaimers.',
};

function compactUsd(value: number): string {
  if (value >= 1000) {
    const compact = (value / 1000).toFixed(value >= 10000 ? 1 : 1).replace(/\.0$/, '');
    return `$${compact}k`;
  }
  return `$${value}`;
}

function wholeUsd(value: number): string {
  return `$${value.toLocaleString('en-US')}`;
}

export default async function ProjectionPage() {
  const { t } = await getT();
  const p = t.projectionPage;
  const modelCLines = p.modelC.lines.map((line) => {
    if (line.key === 'long-tail') {
      return {
        ...line,
        mrr: `${wholeUsd(LONG_TAIL_PROJECTION.baseM12MrrUsd)}/mo`,
        y1: `~${compactUsd(LONG_TAIL_PROJECTION.baseYear1Usd)}`,
      };
    }
    const pool = INVEST_POOL_BY_KEY[line.key];
    if (!pool) return line;
    return {
      ...line,
      mrr: `${wholeUsd(pool.baseM12MrrUsd)}/mo`,
      y1: `~${compactUsd(pool.baseYear1Usd)}`,
    };
  });
  const combinedTotals = {
    mrr: `~${compactUsd(INVEST_POOL_TOTALS.combinedM12MrrUsd + LONG_TAIL_PROJECTION.baseM12MrrUsd)} MRR`,
    y1: `~${compactUsd(INVEST_POOL_TOTALS.combinedYear1Usd + LONG_TAIL_PROJECTION.baseYear1Usd)}`,
  };
  const calcRows = p.calcRows.map((row) => {
    const pool = INVEST_POOL_BY_KEY[row.key];
    if (!pool) return row;
    const d10 = ((10 / pool.entryValUsd) * 100).toFixed(3).replace(/0+$/, '').replace(/\.$/, '');
    return {
      ...row,
      mrr: `${wholeUsd(pool.baseM12MrrUsd)}/mo`,
      val: `~${compactUsd(pool.entryValUsd)}`,
      cap: wholeUsd(pool.poolCapUsd),
      rate: `${wholeUsd(Math.round(pool.ratePerOnePercentUsd))} per 1%`,
      d10: `${d10}%`,
    };
  });
  const calcTotals = {
    val: `~${compactUsd(INVEST_POOL_TOTALS.combinedEntryValUsd)} combined entry valuation`,
    max: `~${compactUsd(INVEST_POOL_TOTALS.maxPoolUsd)} if every 30% pool sells out`,
  };
  return (
    <main className="min-h-screen bg-black text-white">
      <div className="fixed inset-0 spotlight-halo opacity-20 pointer-events-none" />
      <InvestNav active="projection" />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 hero-grid opacity-40" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-20 pb-14 text-center">
          <div className="mb-6 animate-fade-in">
            <Chip>{p.chip}</Chip>
          </div>
          <h1 className="text-4xl sm:text-6xl font-serif-display tracking-tight mb-6 text-[#fcfdff] animate-fade-up">
            {p.heroA}
            <br />
            <span className="text-iris">{p.heroB}</span>
          </h1>
          <p
            className="text-base sm:text-xl text-[#a1a4a5] max-w-2xl mx-auto leading-relaxed animate-fade-up"
            style={{ animationDelay: '0.1s' }}
          >
            {p.heroSub}
          </p>
        </div>
      </section>

      {/* Market anchors */}
      <section className="relative py-16 border-t border-[#292d30]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            index={p.anchorsIndex}
            title={p.anchorsTitle}
            accent={p.anchorsAccent}
            sub={p.anchorsSub}
          />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {p.anchors.map((a) => (
              <div key={a.stat} className="rounded-lg border border-[#292d30] bg-[#0a0a0c] p-5">
                <div className="text-4xl font-bold text-iris mb-1">{a.stat}</div>
                <div className="text-base text-white mb-2">{a.label}</div>
                <div className="text-sm font-mono-label text-[#6e727a] leading-snug">{a.source}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Model A — subscriptions */}
      <section className="relative py-16 border-t border-[#292d30]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            index={p.modelA.index}
            title={p.modelA.title}
            accent={p.modelA.accent}
            sub={p.modelA.sub}
          />
          <div className="rounded-lg border border-[#292d30] bg-[#0a0a0c] overflow-hidden">
            <div className="hidden sm:grid grid-cols-12 gap-2 px-5 py-3 border-b border-[#292d30] text-sm font-mono-label uppercase tracking-[0.15em] text-[#464a4d]">
              <div className="col-span-4">{p.modelA.colSurface}</div>
              <div className="col-span-2">{p.modelA.colPrice}</div>
              <div className="col-span-1 text-right">M3</div>
              <div className="col-span-1 text-right">M6</div>
              <div className="col-span-1 text-right">M12</div>
              <div className="col-span-1 text-right">{p.modelA.colM12mrr}</div>
              <div className="col-span-2 text-right">{p.modelA.colY1}</div>
            </div>
            {p.modelA.lines.map((l) => (
              <div key={l.surface} className="border-b border-[#1a1d20] last:border-0">
                <div className="grid grid-cols-2 sm:grid-cols-12 gap-2 px-5 py-4 items-center">
                  <div className="col-span-2 sm:col-span-4">
                    <div className="text-lg text-white">{l.surface}</div>
                    <div className="text-sm text-[#6e727a] mt-1 leading-relaxed">{l.note}</div>
                  </div>
                  <div className="text-lg text-[#a1a4a5] sm:col-span-2">{l.price}</div>
                  <div className="text-lg font-mono-label text-[#a1a4a5] sm:text-right sm:col-span-1">
                    <span className="sm:hidden text-[#464a4d]">M3 </span>
                    {l.m3 ?? '—'}
                  </div>
                  <div className="text-lg font-mono-label text-[#a1a4a5] sm:text-right sm:col-span-1">
                    <span className="sm:hidden text-[#464a4d]">M6 </span>
                    {l.m6 ?? '—'}
                  </div>
                  <div className="text-lg font-bold font-mono-label text-white sm:text-right sm:col-span-1">
                    <span className="sm:hidden text-[#464a4d]">M12 </span>
                    {l.m12 ?? '—'}
                  </div>
                  <div className="text-lg font-bold font-mono-label text-iris sm:text-right sm:col-span-1">
                    {l.m12mrr}
                  </div>
                  <div className="text-lg font-bold font-mono-label text-[#3ad389] sm:text-right sm:col-span-2">
                    {l.y1}
                  </div>
                </div>
              </div>
            ))}
            <div className="grid grid-cols-2 sm:grid-cols-12 gap-2 px-5 py-4 bg-[#0d0b14] border-t border-[#292d30] items-center">
              <div className="col-span-2 sm:col-span-8 text-base font-semibold text-white">
                {p.modelA.totalLabel}
              </div>
              <div className="text-2xl font-bold font-mono-label text-iris sm:text-right sm:col-span-2">
                {p.totalsA.mrr}
              </div>
              <div className="text-2xl font-bold font-mono-label text-[#3ad389] sm:text-right sm:col-span-2">
                {p.totalsA.y1}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Model B — ads only */}
      <section className="relative py-16 border-t border-[#292d30]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            index={p.modelB.index}
            title={p.modelB.title}
            accent={p.modelB.accent}
            sub={p.modelB.sub}
          />
          <div className="rounded-lg border border-[#292d30] bg-[#0a0a0c] overflow-hidden">
            <div className="hidden sm:grid grid-cols-12 gap-2 px-5 py-3 border-b border-[#292d30] text-sm font-mono-label uppercase tracking-[0.15em] text-[#464a4d]">
              <div className="col-span-4">{p.modelB.colSurface}</div>
              <div className="col-span-2">{p.modelB.colHow}</div>
              <div className="col-span-1 text-right">M3</div>
              <div className="col-span-1 text-right">M6</div>
              <div className="col-span-1 text-right">{p.modelB.colM12}</div>
              <div className="col-span-3 text-right">{p.modelB.colY1}</div>
            </div>
            {p.modelB.lines.map((l) => (
              <div key={l.surface} className="border-b border-[#1a1d20] last:border-0">
                <div className="grid grid-cols-2 sm:grid-cols-12 gap-2 px-5 py-4 items-center">
                  <div className="col-span-2 sm:col-span-4">
                    <div className="text-lg text-white">{l.surface}</div>
                    <div className="text-sm text-[#6e727a] mt-1 leading-relaxed">{l.note}</div>
                  </div>
                  <div className="text-lg text-[#a1a4a5] sm:col-span-2">{l.how}</div>
                  <div className="text-lg font-mono-label text-[#a1a4a5] sm:text-right sm:col-span-1">
                    <span className="sm:hidden text-[#464a4d]">M3 </span>
                    {l.m3}
                  </div>
                  <div className="text-lg font-mono-label text-[#a1a4a5] sm:text-right sm:col-span-1">
                    <span className="sm:hidden text-[#464a4d]">M6 </span>
                    {l.m6}
                  </div>
                  <div className="text-lg font-bold font-mono-label text-iris sm:text-right sm:col-span-1">
                    {l.m12}
                  </div>
                  <div className="text-lg font-bold font-mono-label text-[#3ad389] sm:text-right sm:col-span-3">
                    {l.y1}
                  </div>
                </div>
              </div>
            ))}
            <div className="grid grid-cols-2 sm:grid-cols-12 gap-2 px-5 py-4 bg-[#0d0b14] border-t border-[#292d30] items-center">
              <div className="col-span-2 sm:col-span-8 text-base font-semibold text-white">
                {p.modelB.totalLabel}
              </div>
              <div className="text-2xl font-bold font-mono-label text-iris sm:text-right sm:col-span-1">
                {p.totalsB.mrr}
              </div>
              <div className="text-2xl font-bold font-mono-label text-[#3ad389] sm:text-right sm:col-span-3">
                {p.totalsB.y1}
              </div>
            </div>
          </div>
          <p className="text-sm font-mono-label text-[#464a4d] mt-4 text-center">
            {p.modelB.footnote}
          </p>
        </div>
      </section>

      {/* Model C — combined */}
      <section className="relative py-16 border-t border-[#292d30]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            index={p.modelC.index}
            title={p.modelC.title}
            accent={p.modelC.accent}
            sub={p.modelC.sub}
          />
          <div className="rounded-lg border border-[#292d30] bg-[#0a0a0c] overflow-hidden">
            <div className="hidden sm:grid grid-cols-12 gap-2 px-5 py-3 border-b border-[#292d30] text-sm font-mono-label uppercase tracking-[0.15em] text-[#464a4d]">
              <div className="col-span-6">{p.modelC.colProduct}</div>
              <div className="col-span-3 text-right">{p.modelC.colM12}</div>
              <div className="col-span-3 text-right">{p.modelC.colY1}</div>
            </div>
            {modelCLines.map((l) => (
              <div
                key={l.surface}
                className="grid grid-cols-2 sm:grid-cols-12 gap-2 px-5 py-3.5 border-b border-[#1a1d20] last:border-0 items-center"
              >
                <div className="col-span-2 sm:col-span-6 text-lg text-white">{l.surface}</div>
                <div className="text-lg font-bold font-mono-label text-iris sm:text-right sm:col-span-3">
                  {l.mrr}
                </div>
                <div className="text-lg font-bold font-mono-label text-[#3ad389] sm:text-right sm:col-span-3">
                  {l.y1}
                </div>
              </div>
            ))}
            <div className="grid grid-cols-2 sm:grid-cols-12 gap-2 px-5 py-4 bg-[#0d0b14] border-t border-[#292d30] items-center">
              <div className="col-span-2 sm:col-span-6 text-base font-semibold text-white">
                {p.modelC.totalLabel}
              </div>
              <div className="text-2xl font-bold font-mono-label text-iris sm:text-right sm:col-span-3">
                {combinedTotals.mrr}
              </div>
              <div className="text-2xl font-bold font-mono-label text-[#3ad389] sm:text-right sm:col-span-3">
                {combinedTotals.y1}
              </div>
            </div>
          </div>
          <p className="text-sm font-mono-label text-[#464a4d] mt-4 text-center">
            {p.modelC.footnote}
          </p>

          {/* Scenarios */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-10">
            {p.modelC.scenarios.map((s, i) => (
              <div
                key={s.name}
                className={`rounded-lg border p-6 ${
                  i === 1 ? 'border-[#9281f7]/30 bg-[#0d0b14]' : 'border-[#292d30] bg-[#0a0a0c]'
                }`}
              >
                <div className="text-sm font-mono-label uppercase tracking-[0.2em] text-[#6e727a] mb-3">
                  {s.name}
                </div>
                <div className="text-3xl font-bold text-white">{s.mrr}</div>
                <div className="text-2xl font-bold font-mono-label text-[#3ad389] mt-2">{s.y1}</div>
                <p className="text-base text-[#a1a4a5] leading-relaxed">{s.premise}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Assumptions */}
      <section className="relative py-16 border-t border-[#292d30]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            index={p.assumpIndex}
            title={p.assumpTitle}
            accent={p.assumpAccent}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {p.assumptions.map((a) => (
              <div key={a.label} className="rounded-lg border border-[#292d30] bg-[#0a0a0c] p-5">
                <div className="text-sm font-mono-label uppercase tracking-[0.2em] text-iris mb-2">
                  {a.label}
                </div>
                <div className="text-base text-[#a1a4a5] leading-relaxed">{a.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Marketing engine */}
      <section className="relative py-16 border-t border-[#292d30]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            index={p.mktIndex}
            title={p.mktTitle}
            accent={p.mktAccent}
            sub={p.mktSub}
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
            {p.marketing.map((m) => (
              <div
                key={m.phase}
                className="rounded-lg border border-[#292d30] bg-[#0a0a0c] p-6 flex flex-col"
              >
                <div className="flex items-center justify-between mb-1">
                  <div className="text-sm font-mono-label text-[#464a4d]">{m.months}</div>
                  <div className="text-lg font-bold font-mono-label text-iris">{m.budget}</div>
                </div>
                <h3 className="text-base font-semibold text-white mb-2">{m.phase}</h3>
                <p className="text-base text-[#a1a4a5] leading-relaxed flex-1">{m.focus}</p>
                <div className="border-t border-[#1a1d20] pt-3 mt-4 text-sm font-mono-label text-[#3ad389]">
                  → {m.output}
                </div>
              </div>
            ))}
          </div>

          {/* Owned growth engine */}
          <div className="rounded-lg border border-[#9281f7]/30 bg-[#0d0b14] p-6 mb-8">
            <div className="flex items-center justify-between mb-5">
              <div className="text-sm font-mono-label uppercase tracking-[0.2em] text-iris">
                {p.ownedTitle}
              </div>
              <div className="text-lg font-bold font-mono-label text-[#3ad389]">{p.ownedEquiv}</div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {p.owned.map((o) => (
                <div key={o.asset} className="rounded-lg border border-[#292d30] bg-[#0a0a0c] p-4">
                  <div className="text-base font-semibold text-white mb-1">{o.asset}</div>
                  <div className="text-sm font-mono-label text-iris mb-2">{o.scale}</div>
                  <div className="text-base text-[#a1a4a5] leading-relaxed mb-2">{o.channel}</div>
                  <div className="text-sm font-mono-label text-[#3ad389]">→ {o.output}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Funnel strip */}
          <div className="rounded-lg border border-[#292d30] bg-[#0a0a0c] p-6">
            <div className="text-sm font-mono-label uppercase tracking-[0.2em] text-iris mb-5">
              {p.funnelTitle}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
              {p.funnel.map((f) => (
                <div key={f.step} className="text-center">
                  <div className="text-sm font-mono-label text-[#464a4d] mb-1.5">{f.step}</div>
                  <div className="text-base font-semibold text-white">{f.value}</div>
                  <div className="text-sm text-[#6e727a] mt-1 leading-snug">{f.note}</div>
                </div>
              ))}
            </div>
            <p className="text-sm text-[#6e727a] mt-5 leading-relaxed border-t border-[#1a1d20] pt-4">
              {p.funnelNote}
            </p>
          </div>
        </div>
      </section>

      {/* Share calculator */}
      <section className="relative py-16 border-t border-[#292d30]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SectionHeading
            index={p.calcIndex}
            title={p.calcTitle}
            accent={p.calcAccent}
            sub={p.calcSub}
          />
          <div className="rounded-lg border border-[#292d30] bg-[#0a0a0c] overflow-hidden">
            <div className="hidden sm:grid grid-cols-12 gap-2 px-5 py-3 border-b border-[#292d30] text-sm font-mono-label uppercase tracking-[0.15em] text-[#464a4d]">
              <div className="col-span-3">{p.calcColProduct}</div>
              <div className="col-span-2 text-right">{p.calcColM12}</div>
              <div className="col-span-2 text-right">{p.calcColRate}</div>
              <div className="col-span-2 text-right">{p.calcColD10}</div>
              <div className="col-span-3 text-right">{p.calcColPay}</div>
            </div>
            {calcRows.map((r) => (
              <div
                key={r.p}
                className="grid grid-cols-2 sm:grid-cols-12 gap-2 px-5 py-3.5 border-b border-[#1a1d20] last:border-0 items-center"
              >
                <div className="col-span-2 sm:col-span-3">
                  <div className="text-lg text-white">{r.p}</div>
                  <div className="text-base text-[#6e727a] mt-0.5">
                    {p.entryVal} {r.val} {p.poolEq} {r.cap}
                  </div>
                </div>
                <div className="text-lg font-mono-label text-[#a1a4a5] sm:text-right sm:col-span-2">
                  {r.mrr}
                </div>
                <div className="text-lg font-bold font-mono-label text-white sm:text-right sm:col-span-2">
                  {r.rate}
                </div>
                <div className="text-lg font-bold font-mono-label text-iris sm:text-right sm:col-span-2">
                  {r.d10}
                </div>
                <div className="text-lg font-bold font-mono-label text-[#3ad389] sm:text-right sm:col-span-3">
                  {r.pay10}
                  {p.perMo}
                </div>
              </div>
            ))}
            <div className="grid grid-cols-2 sm:grid-cols-12 gap-2 px-5 py-4 bg-[#0d0b14] border-t border-[#292d30] items-center">
              <div className="col-span-2 sm:col-span-6 text-base font-semibold text-white">
                {p.calcTotalLabel}
              </div>
              <div className="text-2xl font-bold font-mono-label text-[#a1a4a5] sm:text-right sm:col-span-3">
                {calcTotals.val}
              </div>
              <div className="text-2xl font-bold font-mono-label text-iris sm:text-right sm:col-span-3">
                {calcTotals.max}
              </div>
            </div>
          </div>
          <p className="text-sm font-mono-label text-[#464a4d] mt-4 text-center">{p.calcFoot}</p>

          {/* Worked example */}
          <div className="rounded-lg border border-[#9281f7]/30 bg-[#0d0b14] p-6 mt-6">
            <div className="text-sm font-mono-label uppercase tracking-[0.2em] text-iris mb-4">
              {p.workedTitle}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 text-base text-[#a1a4a5] leading-relaxed">
              <div>
                <span className="text-white font-semibold">{p.worked1a}</span> {p.worked1b}
              </div>
              <div>
                <span className="text-white font-semibold">{p.worked2a}</span> {p.worked2b}
              </div>
              <div>
                <span className="text-white font-semibold">{p.worked3a}</span> {p.worked3b}
              </div>
            </div>
          </div>

          {/* Structure rules */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
            {p.rules.map((r) => (
              <div key={r.t} className="rounded-lg border border-[#292d30] bg-[#0a0a0c] p-5">
                <div className="text-base font-semibold text-white mb-2">{r.t}</div>
                <div className="text-base text-[#a1a4a5] leading-relaxed">{r.d}</div>
              </div>
            ))}
          </div>

          {/* How to take a position */}
          <div className="rounded-lg border border-[#1f5c38] bg-[#0a120c] p-6 mt-6">
            <div className="text-sm font-mono-label uppercase tracking-[0.2em] text-[#3ad389] mb-4">
              {p.positionTitle}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 text-base text-[#a1a4a5] leading-relaxed">
              <div>
                <span className="text-white font-semibold">{p.pos1a}</span> {p.pos1b}{' '}
                <a href="mailto:hello@devproflow.com" className="text-iris underline">
                  hello@devproflow.com
                </a>{' '}
                {p.pos1c}
              </div>
              <div>
                <span className="text-white font-semibold">{p.pos2a}</span>{' '}
                <span className="font-mono-label text-white">admin.devproflow@gmail.com</span>{' '}
                {p.pos2b}
              </div>
              <div>
                <span className="text-white font-semibold">{p.pos3a}</span> {p.pos3b}{' '}
                <a href="/invest/terms" className="text-iris underline">
                  {p.pos3c}
                </a>{' '}
                {p.pos3d}
              </div>
            </div>
            <div className="mt-5">
              <a href="/invest/join" className="btn-white-pill inline-flex items-center gap-2">
                {p.positionBtn}
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
              <p className="text-sm text-[#6e727a] mt-2">{p.positionNote}</p>
            </div>
            <p className="text-sm text-[#6e727a] mt-5 leading-relaxed border-t border-[#1a1d20] pt-4">
              {p.posFootA} <strong className="text-white">{p.posFootB}</strong>
              {p.posFootC}{' '}
              <strong className="text-white">{p.posFootD}</strong> {p.posFootE}{' '}
              <strong className="text-white">{p.posFootF}</strong> {p.posFootG}
            </p>
          </div>

          {/* New-idea co-build tier */}
          <div className="rounded-lg border border-[#3b2f5e] bg-[#0d0a14] p-6 mt-6">
            <div className="text-sm font-mono-label uppercase tracking-[0.2em] text-iris mb-4">
              {p.cobuildTitle}
            </div>
            <p className="text-base text-[#a1a4a5] leading-relaxed">
              {p.cobuildA}{' '}
              <span className="text-white font-semibold">{p.cobuildB}</span> {p.cobuildC}{' '}
              <span className="text-white font-semibold">{p.cobuildD}</span>
              {p.cobuildE}{' '}
              <span className="text-white font-semibold">{p.cobuildF}</span> {p.cobuildG}{' '}
              <span className="text-white font-semibold">{p.cobuildH}</span>
              {p.cobuildI}
            </p>
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="relative py-16 border-t border-[#292d30]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="rounded-lg border border-[#4c3a15] bg-[#14110a] p-6 sm:p-8">
            <div className="text-sm font-mono-label uppercase tracking-[0.2em] text-[#ffca16] mb-4">
              {p.discTitle}
            </div>
            <div className="space-y-3 text-base text-[#a1a4a5] leading-relaxed">
              {p.disc.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-16 border-t border-[#292d30]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-serif-display tracking-tight mb-4 text-[#fcfdff]">
            {p.ctaA} <span className="text-iris">{p.ctaB}</span>
          </h2>
          <p className="text-base text-[#a1a4a5] max-w-xl mx-auto mb-8">{p.ctaSub}</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="/invest/offer" className="btn-white-pill inline-flex items-center gap-2">
              {p.btn1}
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
              href="mailto:hello@devproflow.com?subject=Projection%20questions"
              className="btn-ghost inline-flex items-center gap-2 text-sm"
            >
              {p.btn2}
            </a>
          </div>
        </div>
      </section>

      <InvestFooter />
    </main>
  );
}
