import { getUniversitiesByType } from '@/data/portalData';
import { buildMetadata } from '@/lib/seo';
import UniversityCard from '@/components/UniversityCard';

export const metadata = buildMetadata({
  title: 'International Branch Campuses in Malaysia',
  description: 'Monash University Malaysia, University of Nottingham Malaysia, and Heriot-Watt University Malaysia fee structures and admissions.',
  path: '/universities/branch-campuses'
});

export default function BranchCampusesPage() {
  const list = getUniversitiesByType('branch_campus');
  return (
    <div>
      <section className="bg-[#222E68] text-white py-12 border-b-4 border-b-[#CCA847]">
        <div className="dh-container">
          <span className="text-xs font-bold uppercase tracking-wider text-[#CCA847]">UK &amp; Australian Degree Campuses</span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white mt-1">International Branch Campuses</h1>
          <p className="text-[#E4E8F5] mt-2 max-w-2xl">
            Earn identical Australian or British degrees in Malaysia at lower tuition and living expenses. Note: 6% SST applies to non-Malaysian students.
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
