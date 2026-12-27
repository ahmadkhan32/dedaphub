import UniversityDirectory from '@/components/UniversityDirectory';
import { buildMetadata } from '@/lib/seo';
const title = 'Universities in Malaysia';
const description =
  'Search by city, institution type or study level. Open a university to check its campuses, entry requirements and tuition.';
export const metadata = buildMetadata({ title, description, path: '/universities' });
export default function Page() {
  return <UniversityDirectory type="all" title={title} description={description} />;
}
