import { portal } from '@/lib/wordpress';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { COURSES } from '@/data/portalData';
import { buildMetadata } from '@/lib/seo';

export function generateStaticParams() {
  return COURSES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const c = COURSES.find((x) => x.slug === slug);
  if (!c) return buildMetadata({ title: 'Course Not Found' });
  return buildMetadata({
    title: `${c.name} Universities in Malaysia`,
    description: c.summary,
    path: `/courses/${c.slug}`,
  });
}

export default async function CourseDetailPage({ params }) {
  const { universities: UNIVERSITIES, settings } = await portal();
  const { slug } = await params;
  const course = COURSES.find((x) => x.slug === slug);
  if (!course) notFound();

  const matches = UNIVERSITIES.flatMap((u) =>
    u.programmes.filter((p) => p.course === course.slug).map((p) => ({ uni: u, prog: p })),
  );

  return (
    <div>
      <section className="bg-[#222E68] text-white py-12 border-b-4 border-b-[#CCA847]">
        <div className="dh-container">
          <Link href="/courses" className="text-xs font-bold text-[#CCA847] hover:underline">
            &larr; All Courses
          </Link>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">{course.name}</h1>
          <p className="text-[#E4E8F5] mt-2 max-w-2xl">{course.summary}</p>
        </div>
      </section>
      <section className="dh-container py-12">
        {matches.length ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {matches.map(({ uni, prog }) => (
              <article
                key={`${uni.slug}-${prog.name}`}
                className="bg-white border border-[#DFE3EC] rounded-lg p-6"
              >
                <span className="inline-block text-[11px] font-bold uppercase bg-[#E9ECF5] text-[#222E68] px-2 py-0.5 rounded">
                  {prog.level}
                </span>
                <h2 className="text-lg font-bold text-[#222E68] mt-2">{prog.name}</h2>
                <p className="text-sm text-[#5A6275] mt-1">
                  {uni.name} ({uni.city})
                </p>
                {prog.durationMonths > 0 && <p className="text-xs text-[#5A6275] mt-1">Duration: {prog.durationMonths} months</p>}
                <Link href={`/programmes/${prog.slug}`} className="btn-outline-navy mt-4 text-xs w-full">
                  View programme
                </Link>
              </article>
            ))}
          </div>
        ) : (
          <div className="bg-white border border-[#DFE3EC] rounded-lg p-8">
            <p className="text-sm text-[#22283A]">
              Multiple public and private Malaysian universities offer {course.name}. Contact DedaHub on
              <a className="underline" href={settings.whatsapp}>WhatsApp ({settings.phone})</a> for a custom shortlist and current fee sheet.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
