import type { Metadata } from 'next';
import { Suspense } from 'react';
import { getT } from '../../lib/i18n';
import ComingSoonContent from './coming-soon-content';

export const metadata: Metadata = {
  title: 'Coming Soon — DevProFlow Lumina',
  description: 'This product is under active development. Stay tuned for updates.',
};

export default async function ComingSoonPage() {
  const { t } = await getT();
  return (
    <Suspense fallback={null}>
      <ComingSoonContent t={t} />
    </Suspense>
  );
}
