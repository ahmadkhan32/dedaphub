import { EMGS_FEES_OFFICIAL } from '@/data/portalData';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Malaysia Student Visa Guidance (EMGS & MDAC)',
  description: 'EMGS Student Pass stages, statutory processing fees (2025/2026), eVAL, health screening, i-Kad, and Malaysia Digital Arrival Card (MDAC).',
  path: '/visa-guidance'
});

const STAGES = [
  { pct: '15%', label: 'Application Submitted', desc: 'University uploads passport, photo, transcripts, and offer letter to EMGS.' },
  { pct: '35%', label: 'Document Verification', desc: 'EMGS verifies academic credentials, passport validity, and health declaration.' },
  { pct: '70%', label: 'eVAL Approved', desc: 'Malaysian Immigration approves your Electronic Visa Approval Letter (eVAL).' },
  { pct: '80–100%', label: 'Post-Arrival Endorsement', desc: 'Complete panel medical check within 7 days, Student Pass sticker, and i-Kad issuance.' }
];

export default function VisaGuidancePage() {
  return (
    <div>
      <section className="bg-[#222E68] text-white py-12 border-b-4 border-b-[#CCA847]">
        <div className="dh-container">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">EMGS Student Visa &amp; MDAC Guide</h1>
          <p className="text-[#E4E8F5] mt-2 max-w-2xl">Official student pass processing workflow, mandatory costs, and pre-arrival MDAC submission requirements.</p>
        </div>
      </section>
      <div className="dh-container py-12 space-y-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {STAGES.map((s) => (
            <div key={s.pct} className="bg-white border border-[#DFE3EC] border-t-4 border-t-[#222E68] rounded-lg p-5">
              <span className="text-2xl font-extrabold text-[#CCA847]">{s.pct}</span>
              <h2 className="text-base font-bold text-[#222E68] mt-1">{s.label}</h2>
              <p className="text-xs text-[#5A6275] mt-2">{s.desc}</p>
            </div>
          ))}
        </div>

        <div className="bg-[#FBF4DF] border border-[#CCA847] rounded-lg p-5 text-sm text-[#5B4510]">
          <strong>Malaysia Digital Arrival Card (MDAC):</strong> All foreign travelers (including incoming international students) must complete the free online MDAC declaration within <strong>3 days before arriving in Malaysia</strong> at the official Immigration portal:{' '}
          <a href="https://imigresen-online.imi.gov.my/mdac/main" target="_blank" rel="noopener noreferrer" className="underline font-bold">
            imigresen-online.imi.gov.my/mdac/main
          </a>
        </div>

        <div className="bg-white border border-[#DFE3EC] rounded-lg p-6 overflow-x-auto">
          <h2 className="text-xl font-bold text-[#222E68] mb-3">EMGS Statutory Fee Table ({EMGS_FEES_OFFICIAL.academicYear})</h2>
          <table className="w-full text-left border-collapse text-sm min-w-[600px]">
            <thead>
              <tr className="bg-[#222E68] text-white text-xs uppercase">
                <th className="py-2.5 px-3">Item</th>
                <th className="py-2.5 px-3">Base (MYR)</th>
                <th className="py-2.5 px-3">With 8% Tax / Range</th>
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
      </div>
    </div>
  );
}
