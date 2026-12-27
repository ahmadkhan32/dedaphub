import { portal } from '@/lib/wordpress';
import Link from 'next/link';
import { COURSES } from '@/data/portalData';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Courses by Discipline in Malaysia',
  description:
    'Explore Computer Science, Business, Engineering, Medicine, Accounting, Hospitality, Education, and Law programmes in Malaysia.',
  path: '/courses',
});

export default async function CoursesPage() {
  const { universities: UNIVERSITIES, programmes } = await portal();
  return (
    <div>
      <section className="bg-[#222E68] text-white py-12 border-b-4 border-b-[#CCA847]">
        <div className="dh-container">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">Courses by Discipline</h1>
          <p className="text-[#E4E8F5] mt-2 max-w-2xl">
            Choose a field of study to see Malaysian universities offering programmes in that discipline.
          </p>
        </div>
      </section>
      <section className="dh-container py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {COURSES.map((c) => {
          const count = UNIVERSITIES.filter((u) => u.programmes.some((p) => p.course === c.slug)).length;
          return (
            <Link
              key={c.slug}
              href={`/courses/${c.slug}`}
              className="bg-white border border-[#DFE3EC] hover:border-[#222E68] rounded-lg p-6 flex flex-col"
            >
              <span className="text-xs font-bold uppercase text-[#B08A35]">{c.facultyGroup}</span>
              <h2 className="text-lg font-bold text-[#222E68] mt-1">{c.name}</h2>
              <p className="text-sm text-[#5A6275] mt-2 flex-1">{c.summary}</p>
              <span className="text-xs font-bold text-[#222E68] mt-4">
                {count} universities mapped &rarr;
              </span>
            </Link>
          );
        })}
      </section>
    </div>
  );
}
