import UniversityDirectory from '@/components/UniversityDirectory';
import { buildMetadata } from '@/lib/seo';
const title = 'Private universities in Malaysia';
const description =
  'Compare campuses and study options. Check the entry requirements and intake dates for your chosen programme.';
export const metadata = buildMetadata({ title, description, path: '/universities/private' });
export default function Page() {
  return <UniversityDirectory type="private" title={title} description={description} />;
}
