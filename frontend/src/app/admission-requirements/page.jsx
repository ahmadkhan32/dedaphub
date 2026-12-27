import Link from 'next/link';
import { STUDY_LEVELS } from '@/data/portalData';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Admission Requirements for Malaysia Universities',
  description: 'Academic entry grades, English language requirements (IELTS/TOEFL/MUET), and required document checklists for Foundation through PhD.',
  path: '/admission-requirements'
});

const DOCS = [
  'Valid passport scan (minimum 18 months validity recommended, all pages for EMGS)',
  'Passport-size photograph (white background, matte finish per EMGS spec)',
  'Academic transcripts & certificates (O-Level/SSC, A-Level/HSSC, Bachelor’s/Master’s)',
  'English proficiency proof (IELTS / TOEFL / PTE / MUET or institutional letter)',
  'Statement of Purpose (SOP) & CV (mandatory for postgraduate / research)',
  'Research Proposal & supervisor alignment (for Master’s by Research & PhD)',
  'Health Declaration Form & EMGS medical screening post-arrival'
];

export default function AdmissionRequirementsPage() {
  return (
    <div>
      <section className="bg-[#222E68] text-white py-12 border-b-4 border-b-[#CCA847]">
        <div className="dh-container">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">Admission Requirements</h1>
          <p className="text-[#E4E8F5] mt-2 max-w-2xl">Standard academic eligibility, English language thresholds, and required documents across Malaysian universities.</p>
        </div>
      </section>

      <div className="dh-container py-12 space-y-10">
        <div className="overflow-x-auto bg-white border border-[#DFE3EC] rounded-lg">
          <table className="w-full text-left border-collapse min-w-[700px] text-sm">
            <thead>
              <tr className="bg-[#222E68] text-white text-xs uppercase">
                <th className="py-3 px-4">Study Level</th>
                <th className="py-3 px-4">Duration</th>
                <th className="py-3 px-4">Academic Qualification</th>
                <th className="py-3 px-4">English Threshold</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EEF0F4]">
              {STUDY_LEVELS.map((l) => (
                <tr key={l.slug}>
                  <td className="py-3 px-4 font-bold text-[#222E68]">
                    <Link href={`/study-levels/${l.slug}`} className="hover:underline">{l.name}</Link>
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap">{l.typicalDuration}</td>
                  <td className="py-3 px-4">{l.entrySummary}</td>
                  <td className="py-3 px-4">{l.englishSummary}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="bg-white border border-[#DFE3EC] rounded-lg p-6">
          <h2 className="text-xl font-bold text-[#222E68] mb-3">Standard Document Checklist</h2>
          <ul className="list-disc pl-5 space-y-2 text-sm text-[#22283A]">
            {DOCS.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
          <Link href="/apply-now" className="btn-gold mt-6">Request Free Document Check</Link>
        </div>
      </div>
    </div>
  );
}
