import Link from 'next/link';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Application Process — Step-by-Step Guide',
  description: 'Follow the complete admission process from free counselling and offer letter to EMGS eVAL visa approval and arrival in Malaysia.',
  path: '/application-process'
});

const STEPS = [
  { num: '1', title: 'Profile Assessment & Shortlisting', detail: 'Share transcripts, target course, level (Foundation–PhD), and budget. Receive 3–5 matching Public, Private, or Branch Campus choices with separated fee ranges.' },
  { num: '2', title: 'Document Verification', detail: 'Prepare passport scans, notarized/certified transcripts, white-background EMGS photo, SOP/LORs (for PG), or research proposal (for PhD).' },
  { num: '3', title: 'University Application & Offer Letter', detail: 'Submit official application to your chosen university. Conditional or unconditional offer letters typically arrive within 1–3 weeks.' },
  { num: '4', title: 'Fee Deposit & EMGS Submission', detail: 'Accept the offer letter, pay required initial registration/tuition deposit, and your institution lodges your EMGS Student Pass file.' },
  { num: '5', title: 'eVAL Issuance & Single-Entry Visa', detail: 'Once EMGS reaches 70%+, download your Electronic Visa Approval Letter (eVAL) and apply for Single-Entry Visa / eVISA if required for your nationality.' },
  { num: '6', title: 'MDAC, Travel & Post-Arrival Endorsement', detail: 'Submit Malaysia Digital Arrival Card (MDAC) within 3 days before flight, complete medical screening within 7 days of arrival, and collect your i-Kad.' }
];

export default function ApplicationProcessPage() {
  return (
    <div>
      <section className="bg-[#222E68] text-white py-12 border-b-4 border-b-[#CCA847]">
        <div className="dh-container">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">Application Process</h1>
          <p className="text-[#E4E8F5] mt-2 max-w-2xl">Six clear milestones from your initial academic counselling to arriving on campus in Malaysia.</p>
        </div>
      </section>
      <section className="dh-container py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {STEPS.map((s) => (
          <div key={s.num} className="bg-white border border-[#DFE3EC] border-t-4 border-t-[#CCA847] rounded-lg p-6">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#222E68] text-white font-extrabold text-sm">
              {s.num}
            </span>
            <h2 className="text-lg font-bold text-[#222E68] mt-3">{s.title}</h2>
            <p className="text-sm text-[#5A6275] mt-2 leading-relaxed">{s.detail}</p>
          </div>
        ))}
      </section>
      <div className="dh-container pb-12 text-center">
        <Link href="/apply-now" className="btn-gold">Start Your Application Today</Link>
      </div>
    </div>
  );
}
