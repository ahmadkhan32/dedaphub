import UniversityDirectory from '@/components/UniversityDirectory';
import { buildMetadata } from '@/lib/seo';
const title = 'International branch campuses in Malaysia';
const description =
  'Explore Malaysian campuses of overseas universities. Check the courses and tuition for the campus where you plan to study.';
export const metadata = buildMetadata({ title, description, path: '/universities/branch-campuses' });
export default function Page() {
  return <UniversityDirectory type="branch_campus" title={title} description={description} />;
}
