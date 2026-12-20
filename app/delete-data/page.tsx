import PolicyPage from '../../components/policy-page';
import { getT } from '../../lib/i18n';

export const metadata = {
  title: 'Data Deletion Policy · DevProFlow',
  description: 'Data Deletion instructions for DevProFlow and Lumina Ecosystem products.',
};

export default async function DataDeletion() {
  const { t } = await getT();
  return <PolicyPage t={t.deleteDataPage} />;
}
