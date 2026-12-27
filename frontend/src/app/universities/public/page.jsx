import { portal } from '@/lib/wordpress';

import { buildMetadata } from '@/lib/seo';
import UniversityCard from '@/components/UniversityCard';

export const metadata = buildMetadata({
  title: 'Public Universities in Malaysia (IPTA)',
  description:
    'Malaysian public research universities (UM, UKM, UPM, USM, UTM, UUM) comparing heavily subsidized Malaysian vs international tuition fees.',
  path: '/universities/public',
});

export default async function PublicUniversitiesPage() {
  const { universities: UNIVERSITIES, programmes } = await portal();
  const list = UNIVERSITIES.filter((u) => u.type === 'public');
  return (
    <div>
      <section className="bg-[#222E68] text-white py-12 border-b-4 border-b-[#CCA847]">
        <div className="dh-container">
          <span className="text-xs font-bold uppercase tracking-wider text-[#CCA847]">
            IPTA — Government Research Universities
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white mt-1">
            Public Universities in Malaysia
          </h1>
          <p className="text-[#E4E8F5] mt-2 max-w-2xl">
            Subsidized tuition for Malaysian citizens and competitive full-cost international schedules across
            UM, UKM, UPM, USM, UTM, and UUM.
          </p>
        </div>
      </section>
      <section className="dh-container py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {list.map((u) => (
          <UniversityCard key={u.slug} university={u} />
        ))}
      </section>
    </div>
  );
}
