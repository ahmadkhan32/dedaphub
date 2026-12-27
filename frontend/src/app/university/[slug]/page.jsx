import Link from 'next/link';
import { notFound } from 'next/navigation';
import { UNIVERSITIES, getUniversityBySlug, EMGS_FEES_OFFICIAL } from '@/data/portalData';
import { buildMetadata } from '@/lib/seo';
import FeeComparisonTable from '@/components/FeeComparisonTable';
import AdmissionForm from '@/components/AdmissionForm';

export function generateStaticParams() {
  return UNIVERSITIES.map((u) => ({ slug: u.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const uni = getUniversityBySlug(slug);
  if (!uni) return buildMetadata({ title: 'University Not Found' });
  return buildMetadata({
    title: `${uni.name} — Admission & Fee Structure`,
    description: uni.description,
    path: `/university/${uni.slug}`
  });
}

export default async function UniversityDetailPage({ params }) {
  const { slug } = await params;
  const uni = getUniversityBySlug(slug);
  if (!uni) notFound();

  const feeRows = uni.fees.map((f) => ({
    ...f,
    universitySlug: uni.slug,
    universityName: uni.name,
    universityType: uni.type,
    city: uni.city,
    sourceUrl: uni.officialFeeUrl
  }));

  const emgsBase = uni.type === 'public' ? 1000 : 1600;
  const emgsWithEvalTax = Math.round((emgsBase + 150) * 1.08);

  return (
    <div>
      <section className="bg-[#222E68] text-white py-12 border-b-4 border-b-[#CCA847]">
        <div className="dh-container flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="inline-block bg-[#CCA847] text-[#151D44] text-xs font-extrabold uppercase px-2.5 py-1 rounded mb-3">
              {uni.type.replace('_', ' ')} &bull; Est. {uni.established}
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white">{uni.name}</h1>
            <p className="text-[#E4E8F5] mt-2">
              {uni.city}, {uni.state}, Malaysia
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href={`/university/${uni.slug}/fees`} className="btn-gold">
              Full Fee Breakdown
            </Link>
            <a href={uni.officialFeeUrl} target="_blank" rel="noopener noreferrer" className="btn-outline-white">
              Official Fee Page
            </a>
          </div>
        </div>
      </section>

      <div className="dh-container py-12 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white border border-[#DFE3EC] rounded-lg p-6">
            <h2 className="text-xl font-bold text-[#222E68] mb-3">Overview</h2>
            <p className="text-sm leading-relaxed text-[#22283A]">{uni.description}</p>
            <h3 className="text-base font-bold text-[#222E68] mt-6 mb-2">Key Highlights</h3>
            <ul className="list-disc pl-5 text-sm text-[#22283A] space-y-1">
              {uni.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
            <p className="text-xs text-[#5A6275] mt-5 pt-4 border-t border-[#EEF0F4]">
              <strong>Source Note:</strong> {uni.sourceNote}
            </p>
          </div>

          <aside className="bg-white border border-[#DFE3EC] rounded-lg p-6 space-y-4">
            <h2 className="text-lg font-bold text-[#222E68]">Quick Facts</h2>
            <div className="text-sm space-y-3">
              <div>
                <span className="block text-xs font-bold uppercase text-[#5A6275]">Campuses</span>
                <ul className="mt-1 space-y-1">
                  {uni.campuses.map((c) => (
                    <li key={c} className="text-[#22283A]">{c}</li>
                  ))}
                </ul>
              </div>
              <div>
                <span className="block text-xs font-bold uppercase text-[#5A6275]">Main Intakes</span>
                <p className="text-[#22283A] mt-1">{uni.intakes.join(' • ')}</p>
              </div>
              <div>
                <span className="block text-xs font-bold uppercase text-[#5A6275]">Est. EMGS + eVAL (Intl)</span>
                <p className="text-[#222E68] font-bold mt-1">
                  RM {emgsWithEvalTax.toLocaleString()} (incl. 8% tax)
                </p>
                <a href={EMGS_FEES_OFFICIAL.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-xs underline text-[#5A6275]">
                  Official EMGS Portal
                </a>
              </div>
              <div>
                <a href={uni.website} target="_blank" rel="noopener noreferrer" className="btn-outline-navy w-full text-xs">
                  Visit Official Website
                </a>
              </div>
            </div>
          </aside>
        </div>

        <section>
          <h2 className="text-2xl font-extrabold text-[#222E68] mb-4">Sample Programmes Offered</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {uni.programmes.map((p) => (
              <div key={p.name} className="bg-white border border-[#DFE3EC] rounded-lg p-5">
                <span className="inline-block text-[11px] font-bold uppercase bg-[#E9ECF5] text-[#222E68] px-2 py-0.5 rounded">
                  {p.level}
                </span>
                <h3 className="text-base font-bold text-[#222E68] mt-2">{p.name}</h3>
                <p className="text-xs text-[#5A6275] mt-1">Duration: {p.durationMonths} months</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
            <h2 className="text-2xl font-extrabold text-[#222E68]">Tuition Fee Structure</h2>
            <Link href={`/university/${uni.slug}/fees`} className="text-sm font-bold text-[#B08A35] hover:underline">
              Open Dedicated Fee Page &rarr;
            </Link>
          </div>
          <FeeComparisonTable rows={feeRows} showUniversityColumn={false} />
        </section>

        <section id="enquire">
          <h2 className="text-2xl font-extrabold text-[#222E68] mb-4">Apply or Request Fee Sheet for {uni.shortName}</h2>
          <AdmissionForm defaultType="application" defaultUniversity={uni.name} />
        </section>
      </div>
    </div>
  );
}
