import { portal } from '@/lib/wordpress';

import { buildMetadata } from '@/lib/seo';
import UniversityExplorer from '@/components/UniversityExplorer';

export const metadata = buildMetadata({
  title: 'All Malaysian Universities (Public, Private & Branch)',
  description:
    'Explore Malaysian public, private, and international branch campuses with separate International and Malaysian tuition fee structures.',
  path: '/universities',
});

export default async function UniversitiesPage() {
  const { universities: UNIVERSITIES, programmes } = await portal();
  return (
    <div>
      <section className="bg-[#222E68] text-white py-12 border-b-4 border-b-[#CCA847]">
        <div className="dh-container">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">All Malaysian Universities</h1>
          <p className="text-[#E4E8F5] mt-2 max-w-2xl">
            Filter Public Universities (IPTA), Private Universities (IPTS), and International Branch Campuses
            by city, institution type, and study level.
          </p>
        </div>
      </section>
      <section className="dh-container py-12">
        <UniversityExplorer universities={UNIVERSITIES} initialType="all" />
      </section>
    </div>
  );
}
