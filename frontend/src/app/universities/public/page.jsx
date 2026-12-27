import UniversityDirectory from '@/components/UniversityDirectory';
import { buildMetadata } from '@/lib/seo';
const title = 'Public universities in Malaysia';
const description =
  'Find a public university by city or study level. Check the university’s published fees for your programme and student category.';
export const metadata = buildMetadata({ title, description, path: '/universities/public' });
export default function Page() {
  return <UniversityDirectory type="public" title={title} description={description} />;
}
