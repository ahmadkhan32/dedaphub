import Link from 'next/link';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Study in Malaysia Guide — Living Costs & Culture',
  description: 'Practical guide for international students moving to Malaysia: living costs, accommodation, healthcare, public transit, and work rules.',
  path: '/study-in-malaysia'
});

export default function StudyInMalaysiaPage() {
  return (
    <div>
      <section className="bg-[#222E68] text-white py-12 border-b-4 border-b-[#CCA847]">
        <div className="dh-container">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">Study in Malaysia Guide</h1>
          <p className="text-[#E4E8F5] mt-2 max-w-2xl">Everything international students need to plan tuition, living expenses, accommodation, and arrival smoothly.</p>
        </div>
      </section>
      <div className="dh-container py-12 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border border-[#DFE3EC] rounded-lg p-6">
          <h2 className="text-xl font-bold text-[#222E68] mb-3">Estimated Monthly Living Costs</h2>
          <ul className="space-y-2 text-sm text-[#22283A]">
            <li><strong>Accommodation (KL / Sunway / Subang):</strong> RM 500 – RM 1,200/month</li>
            <li><strong>Accommodation (Penang / JB / Sintok):</strong> RM 300 – RM 750/month</li>
            <li><strong>Food &amp; Groceries:</strong> RM 500 – RM 850/month</li>
            <li><strong>Local Transport (MRT / LRT / Bus):</strong> RM 80 – RM 200/month</li>
            <li><strong>Mobile Data &amp; Utilities:</strong> RM 80 – RM 150/month</li>
            <li><strong>Typical Total:</strong> <strong>RM 1,200 – RM 2,200/month</strong></li>
          </ul>
        </div>
        <div className="bg-white border border-[#DFE3EC] rounded-lg p-6">
          <h2 className="text-xl font-bold text-[#222E68] mb-3">Why Students Choose Malaysia</h2>
          <ul className="space-y-2 text-sm text-[#22283A] list-disc pl-5">
            <li>English-medium instruction across universities &amp; research programmes.</li>
            <li>Affordable globally ranked UK, Australian &amp; Malaysian degrees.</li>
            <li>Clear EMGS Student Pass system and safe multicultural campuses.</li>
            <li>Low living costs compared with the UK, US, Canada, or Australia.</li>
          </ul>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/visa-guidance" className="btn-primary text-xs">EMGS Visa Guide</Link>
            <Link href="/fees" className="btn-outline-navy text-xs">Compare Tuition</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
