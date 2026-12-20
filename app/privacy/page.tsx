import PolicyPage from '../../components/policy-page';
import { getT } from '../../lib/i18n';

export const metadata = {
  title: 'Privacy Policy · DevProFlow',
  description: 'Privacy Policy for DevProFlow and Lumina Ecosystem products.',
};

export default async function PrivacyPolicy() {
  const { t } = await getT();
  return <PolicyPage t={t.privacyPage} />;
}
