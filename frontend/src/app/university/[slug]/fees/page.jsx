import Link from 'next/link';
import { notFound } from 'next/navigation';
import { UNIVERSITIES, getUniversityBySlug, EMGS_FEES_OFFICIAL } from '@/data/portalData';
import { buildMetadata } from '@/lib/seo';
import FeeComparisonTable from '@/components/FeeComparisonTable';

export function generateStaticParams() {
  return UNIVERSITIES.map((u) => ({ slug: u.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const uni = getUniversityBySlug(slug);
  if (!uni) return buildMetadata({ title: 'Fees Not Found' });
  return buildMetadata({
    title: `${uni.name} Tuition Fee Breakdown (2025/2026)`,
    description: `Separate International and Malaysian tuition fee schedule for ${uni.name} including SST and EMGS student visa charges.`,
    path: `/university/${uni.slug}/fees`
  });
}

export default async function UniversityFeesPage({ params }) {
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

  return (
    <div>
      <section className="bg-[#222E68] text-white py-12 border-b-4 border-b-[#CCA847]">
        <div className="dh-container">
          <Link href={`/university/${uni.slug}`} className="text-xs font-bold text-[#CCA847] hover:underline">
            &larr; Back to {uni.name}
          </Link>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">
            {uni.name} — Tuition Fee Breakdown
          </h1>
          <p className="text-[#E4E8F5] mt-2 max-w-3xl">
            International vs Malaysian citizen fee schedules, billing periods, registration fees, 6% SST notes, and official bursary source.
          </p>
        </div>
      </section>

      <div className="dh-container py-12 space-y-10">
        <FeeComparisonTable rows={feeRows} showUniversityColumn={false} />

        <div className="bg-white border border-[#DFE3EC] rounded-lg p-6">
          <h2 className="text-xl font-bold text-[#222E68] mb-3">
            Additional Statutory Charges for International Students (EMGS {EMGS_FEES_OFFICIAL.academicYear})
          </h2>
          <p className="text-sm text-[#5A6275] mb-4">{EMGS_FEES_OFFICIAL.serviceTaxNote}</p>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#F4F5F8] text-[#222E68]">
                  <th className="py-2.5 px-3">Fee Item</th>
                  <th className="py-2.5 px-3">Base (MYR)</th>
                  <th className="py-2.5 px-3">Incl. Tax / Range</th>
                  <th className="py-2.5 px-3">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EEF0F4]">
                {EMGS_FEES_OFFICIAL.items.map((item) => (
                  <tr key={item.item}>
                    <td className="py-2.5 px-3 font-medium">{item.item}</td>
                    <td className="py-2.5 px-3">RM {item.baseMyr.toLocaleString()}</td>
                    <td className="py-2.5 px-3 font-bold text-[#222E68]">RM {item.withTaxMyr.toLocaleString()}</td>
                    <td className="py-2.5 px-3 text-xs text-[#5A6275]">{item.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-[#5A6275] mt-4">
            Official EMGS Portal:{' '}
            <a href={EMGS_FEES_OFFICIAL.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline text-[#222E68]">
              {EMGS_FEES_OFFICIAL.sourceUrl}
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
