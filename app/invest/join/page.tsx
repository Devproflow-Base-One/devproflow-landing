import type { Metadata } from 'next';
import { InvestFooter, InvestNav, SectionHeading } from '../../../components/invest-shell';
import { JoinForm } from './join-form';
import { getT } from '../../../lib/i18n';

export const metadata: Metadata = {
  title: 'Register a participation — DevProFlow Open Share',
  description:
    'Register your intended open-share participation: product, amount, and PayPal address for future distributions. Written confirmation follows before any payment.',
  robots: { index: false, follow: false },
};

export default async function InvestJoinPage() {
  const { t } = await getT();
  const j = t.joinPage;
  return (
    <main className="min-h-screen bg-black text-white">
      <div className="fixed inset-0 spotlight-halo opacity-20 pointer-events-none" />
      <InvestNav active="join" />

      <section className="relative py-16 sm:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <SectionHeading index={j.index} title={j.title} accent={j.accent} sub={j.sub} />
          <JoinForm t={t.joinForm} />
          <p className="text-sm text-[#6e727a] mt-6 text-center leading-relaxed">
            {j.footnoteA}{' '}
            <a href="/invest/terms" className="text-iris underline underline-offset-2">
              {j.footnoteTerms}
            </a>{' '}
            {j.footnoteB}{' '}
            <a href="/invest/account" className="text-iris underline underline-offset-2">
              {j.footnoteAccount}
            </a>
            .
          </p>
        </div>
      </section>

      <InvestFooter />
    </main>
  );
}
