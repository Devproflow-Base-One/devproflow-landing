import type { ReactNode } from 'react';
import LangSwitcher from './lang-switcher';
import { getT } from '../lib/i18n';

/* Shared chrome for /invest/* and /owner — server-safe, no client hooks. */

export async function InvestNav({ active }: { active?: string }) {
  const { t } = await getT();
  const links = [
    { href: '/invest', label: t.nav.overview, key: 'invest' },
    { href: '/invest/model', label: t.nav.revenueModel, key: 'model' },
    { href: '/invest/projection', label: t.nav.projection, key: 'projection' },
    { href: '/invest/offer', label: t.nav.openShare, key: 'offer' },
    { href: '/invest/terms', label: t.nav.terms, key: 'terms' },
    { href: '/invest/join', label: t.nav.join, key: 'join' },
    { href: '/invest/account', label: t.nav.account, key: 'account' },
  ];
  return (
    <nav className="z-10 border-b border-[#292d30] bg-black/80 backdrop-blur-xl sticky top-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <a
          href="/"
          className="flex items-center gap-2.5 text-sm font-bold tracking-tight text-white hover:text-iris transition-colors"
        >
          <span className="w-8 h-8 rounded-lg border border-[#292d30] bg-[#0a0a0c] flex items-center justify-center text-sm font-bold">
            D
          </span>
          DevProFlow
          <span className="hidden sm:inline text-[10px] font-mono-label text-[#464a4d] border border-[#292d30] rounded-full px-2 py-0.5">
            investor.relations
          </span>
        </a>
        <div className="flex items-center gap-6 text-sm text-[#a1a4a5] overflow-x-auto whitespace-nowrap max-w-[60vw] sm:max-w-none">
          {links.map((l) =>
            l.key === active ? (
              <span key={l.key} className="text-white">
                {l.label}
              </span>
            ) : (
              <a key={l.key} href={l.href} className="hover:text-white transition-colors">
                {l.label}
              </a>
            ),
          )}
          <a href="/products" className="hidden sm:inline hover:text-white transition-colors">
            {t.nav.products}
          </a>
          <LangSwitcher compact />
        </div>
      </div>
    </nav>
  );
}

export function Chip({ children }: { children: ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#292d30] bg-[#0a0a0c] text-xs text-[#a1a4a5]">
      <span className="inline-block h-1.5 w-1.5 rounded-full bg-iris" />
      <span className="font-mono-label">{children}</span>
    </div>
  );
}

export function SectionHeading({
  index,
  title,
  accent,
  sub,
}: {
  index: string;
  title: string;
  accent: string;
  sub?: string;
}) {
  return (
    <div className="text-center mb-12">
      <div className="mb-4">
        <Chip>{index}</Chip>
      </div>
      <h2 className="text-3xl sm:text-4xl font-serif-display tracking-tight mb-3 text-[#fcfdff]">
        {title} <span className="text-iris">{accent}</span>
      </h2>
      {sub && <p className="text-sm text-[#a1a4a5] max-w-2xl mx-auto">{sub}</p>}
    </div>
  );
}

export function Card({
  title,
  children,
  className = '',
}: {
  title?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`rounded-lg border border-[#292d30] bg-[#0a0a0c] p-6 ${className}`}>
      {title && <h3 className="text-base font-semibold text-white mb-2">{title}</h3>}
      {children}
    </div>
  );
}

export async function InvestFooter() {
  const { t } = await getT();
  return (
    <footer className="relative border-t border-[#292d30] pt-14 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
          <div className="text-xs text-[#6e727a]">{t.footer.investorLine}</div>
          <div className="flex items-center gap-5 text-xs text-[#6e727a]">
            <a href="/products" className="hover:text-white transition-colors">
              {t.nav.products}
            </a>
            <a href="/about" className="hover:text-white transition-colors">
              {t.nav.about}
            </a>
            <a href="/privacy" className="hover:text-white transition-colors">
              {t.footer.privacy}
            </a>
            <a
              href="mailto:hello@devproflow.com?subject=Investor%20inquiry"
              className="hover:text-white transition-colors"
            >
              hello@devproflow.com
            </a>
          </div>
        </div>
        <div className="border-t border-[#1a1d20] pt-5 text-[10px] font-mono-label text-[#464a4d] leading-relaxed">
          {t.footer.investorLegal}
        </div>
      </div>
    </footer>
  );
}
