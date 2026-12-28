import ReferenceTable from '@/components/ReferenceTable';
import { portal } from '@/lib/wordpress';
import Link from 'next/link';

import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Malaysia University Intake Dates (2026)',
  description:
    'Intake months across Malaysian public research universities, private universities, and international branch campuses.',
  path: '/intakes',
});

export default async function IntakesPage() {
  const { universities: UNIVERSITIES } = await portal();
  return (
    <div>
      <section className="bg-[#222E68] text-white py-12 border-b-4 border-b-[#CCA847]">
        <div className="dh-container">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">Intake Dates</h1>
          <p className="text-[#E4E8F5] mt-2 max-w-2xl">
            Check intake availability with your university. Courses and application deadlines vary.
          </p>
        </div>
      </section>
      <section className="dh-container py-12">
        <div className="overflow-hidden bg-white border border-[#DFE3EC] rounded-lg">
          <ReferenceTable
            label="Intakes by university"
            columns={['University', 'Type', 'City', 'Intake guide']}
            rows={UNIVERSITIES.map((u) => ({
              key: u.slug,
              cells: [
                <Link href={'/universities/' + u.slug} className="hover:underline">{u.name}</Link>,
                <span className="capitalize">{u.type.replace('_', ' ')}</span>,
                u.city,
                u.intakes.join(' • '),
              ],
            }))}
          />
        </div>
      </section>
    </div>
  );
}
