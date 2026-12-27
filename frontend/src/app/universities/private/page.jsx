import { portal } from '@/lib/wordpress';

import { buildMetadata } from '@/lib/seo';
import UniversityCard from '@/components/UniversityCard';

export const metadata = buildMetadata({
  title: 'Private Universities in Malaysia (IPTS)',
  description:
    'Leading private universities in Malaysia (APU, Taylor’s, Sunway, UCSI, MMU, SEGi) with Foundation to PhD fee breakdowns.',
  path: '/universities/private',
});

export default async function PrivateUniversitiesPage() {
  const { universities: UNIVERSITIES, programmes } = await portal();
  const list = UNIVERSITIES.filter((u) => u.type === 'private');
  return (
    <div>
      <section className="bg-[#222E68] text-white py-12 border-b-4 border-b-[#CCA847]">
        <div className="dh-container">
          <span className="text-xs font-bold uppercase tracking-wider text-[#CCA847]">
            IPTS — Private Higher Education
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white mt-1">
            Private Universities in Malaysia
          </h1>
          <p className="text-[#E4E8F5] mt-2 max-w-2xl">
            Flexible multi-intake institutions offering Foundation, Diploma, BS, Master&apos;s, and PhD
            degrees. Note: 6% SST applies to non-Malaysian tuition (effective mid-2025).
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
