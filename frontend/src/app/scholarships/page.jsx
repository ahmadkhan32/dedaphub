import { portal } from '@/lib/wordpress';

import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Scholarships & Financial Assistance in Malaysia',
  description:
    'Explore Malaysia International Scholarship (MIS), UM Bright, APU Merit, Jeffrey Cheah, Taylor’s, and Monash awards.',
  path: '/scholarships',
});

export default async function ScholarshipsPage() {
  const { scholarships: SCHOLARSHIPS } = await portal();
  return (
    <div>
      <section className="bg-[#222E68] text-white py-12 border-b-4 border-b-[#CCA847]">
        <div className="dh-container">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">Scholarships &amp; Financial Aid</h1>
          <p className="text-[#E4E8F5] mt-2 max-w-2xl">
            Merit awards, tuition fee rebates, and government-backed research scholarships available in
            Malaysia.
          </p>
        </div>
      </section>
      <section className="dh-container py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SCHOLARSHIPS.map((s) => (
          <article key={s.slug} className="bg-white border border-[#DFE3EC] rounded-lg p-6 flex flex-col">
            <span className="inline-block self-start text-[11px] font-bold uppercase bg-[#FBF4DF] text-[#7C5F16] border border-[#CCA847] px-2 py-0.5 rounded">
              {s.eligibility}
            </span>
            <h2 className="text-lg font-bold text-[#222E68] mt-3">{s.name}</h2>
            <p className="text-xs text-[#5A6275] mt-1">{s.university}</p>
            <p className="text-sm text-[#22283A] mt-3 flex-1">
              <strong>Coverage:</strong> {s.coverage}
            </p>
            <p className="text-xs text-[#5A6275] mt-2">
              <strong>Criteria:</strong> {s.criteria}
            </p>
            <p className="text-xs text-[#5A6275] mt-1">
              <strong>Deadline:</strong> {s.deadline}
            </p>
            {s.sourceUrl && (
              <a
                href={s.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-navy mt-5 text-xs"
              >
                Check Official Source
              </a>
            )}
          </article>
        ))}
      </section>
    </div>
  );
}
