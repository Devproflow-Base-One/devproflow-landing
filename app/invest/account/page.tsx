import type { Metadata } from 'next';
import { InvestFooter, InvestNav, SectionHeading } from '../../../components/invest-shell';
import { AccountPanel } from './account-panel';
import { getT } from '../../../lib/i18n';

export const metadata: Metadata = {
  title: 'Investor account — DevProFlow Open Share',
  description:
    'Private investor dashboard. Sign in with your registered PayPal email and passcode — only your own participations are shown.',
  robots: { index: false, follow: false },
};

export default async function InvestAccountPage() {
  const { t } = await getT();
  const a = t.accountPage;
  return (
    <main className="min-h-screen bg-black text-white">
      <div className="fixed inset-0 spotlight-halo opacity-20 pointer-events-none" />
      <InvestNav active="account" />

      <section className="relative py-16 sm:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <SectionHeading index={a.index} title={a.title} accent={a.accent} sub={a.sub} />
          <AccountPanel t={t.accountPanel} />
        </div>
      </section>

      <InvestFooter />
    </main>
  );
}
