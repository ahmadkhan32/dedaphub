import { getAllFlattenedFees, EMGS_FEES_OFFICIAL } from '@/data/portalData';
import { buildMetadata } from '@/lib/seo';
import FeeComparisonTable from '@/components/FeeComparisonTable';

export const metadata = buildMetadata({
  title: 'Malaysia University Tuition Fee Comparison (2025/2026)',
  description: 'Compare International vs Malaysian tuition fees across public, private, and branch campus universities in Malaysia, plus EMGS visa costs and 6% SST notes.',
  path: '/fees'
});

export default function FeesPage() {
  const rows = getAllFlattenedFees();
  return (
    <div>
      <section className="bg-[#222E68] text-white py-12 border-b-4 border-b-[#CCA847]">
        <div className="dh-container">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">Tuition Fee Comparison</h1>
          <p className="text-[#E4E8F5] mt-2 max-w-3xl">
            Every row clearly distinguishes <strong>International</strong> vs <strong>Malaysian</strong> student fees, billing period, currency (MYR / USD), 6% SST status, and official university source URL.
          </p>
        </div>
      </section>

      <div className="dh-container py-12 space-y-12">
        <FeeComparisonTable rows={rows} showUniversityColumn={true} />

        <section className="bg-white border border-[#DFE3EC] rounded-lg p-6">
          <h2 className="text-2xl font-extrabold text-[#222E68] mb-2">
            Official EMGS Student Visa &amp; Statutory Costs ({EMGS_FEES_OFFICIAL.academicYear})
          </h2>
          <p className="text-sm text-[#5A6275] mb-4">{EMGS_FEES_OFFICIAL.serviceTaxNote}</p>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#222E68] text-white text-xs uppercase">
                  <th className="py-3 px-4">Fee Item</th>
                  <th className="py-3 px-4">Base (MYR)</th>
                  <th className="py-3 px-4">With Tax / Range (MYR)</th>
                  <th className="py-3 px-4">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EEF0F4]">
                {EMGS_FEES_OFFICIAL.items.map((item) => (
                  <tr key={item.item}>
                    <td className="py-3 px-4 font-medium">{item.item}</td>
                    <td className="py-3 px-4">RM {item.baseMyr.toLocaleString()}</td>
                    <td className="py-3 px-4 font-bold text-[#222E68]">RM {item.withTaxMyr.toLocaleString()}</td>
                    <td className="py-3 px-4 text-xs text-[#5A6275]">{item.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-[#5A6275] mt-4">
            Source:{' '}
            <a href={EMGS_FEES_OFFICIAL.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline text-[#222E68]">
              EMGS Official Portal
            </a>
          </p>
        </section>
      </div>
    </div>
  );
}
