import HomePage from '../components/home-page';
import { getT } from '../lib/i18n';

export default async function Page() {
  const { t } = await getT();
  return <HomePage t={t} />;
}
