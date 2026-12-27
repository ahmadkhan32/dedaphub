import { portal } from '@/lib/wordpress';
import Link from 'next/link';
import { STUDY_LEVELS } from '@/data/portalData';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Admission Requirements for Malaysia Universities',
  description:
    'Academic entry grades, English language requirements (IELTS/TOEFL/MUET), and required document checklists for Foundation through PhD.',
  path: '/admission-requirements',
});

const DOCS = [
  'Valid passport scan (minimum 18 months validity recommended, all pages for EMGS)',
  'Passport-size photograph (white background, matte finish per EMGS spec)',
  'Academic transcripts & certificates (O-Level/SSC, A-Level/HSSC, Bachelor’s/Master’s)',
  'English proficiency proof (IELTS / TOEFL / PTE / MUET or institutional letter)',
  'Statement of Purpose (SOP) & CV (where requested)',
  'Research Proposal & supervisor alignment (for Master’s by Research & PhD)',
  'Health Declaration Form & EMGS medical screening post-arrival',
];

export default async function AdmissionRequirementsPage() {
  const { universities } = await portal();
  return (
    <div>
      <section className="bg-[#222E68] text-white py-12 border-b-4 border-b-[#CCA847]">
        <div className="dh-container">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">Admission Requirements</h1>
          <p className="text-[#E4E8F5] mt-2 max-w-2xl">
            Use these examples to prepare. Each university sets its own qualifications, language scores and
            deadlines for each programme.
          </p>
        </div>
      </section>

      <div className="dh-container py-12 space-y-10">
        <section className="stack">
          <h2 className="headline">University entry guides</h2>
          <p>
            These are individual qualification routes. Follow the source for full conditions and other entry
            routes.
          </p>
          <div className="cards">
            {universities.flatMap((u) =>
              u.admissions.map((a, i) => (
                <article key={u.slug + i} className="panel">
                  <Link className="text-link" href={'/universities/' + u.slug}>
                    {u.name}
                  </Link>
                  <h3>{a.title.replace(/ ·$/, '')}</h3>
                  <p>{a.detail}</p>
                  {a.url && (
                    <a className="text-link mt-3" href={a.url}>
                      Entry requirements ↗
                    </a>
                  )}
                </article>
              )),
            )}
          </div>
        </section>
        <div className="overflow-x-auto bg-white border border-[#DFE3EC] rounded-lg">
          <table className="w-full text-left border-collapse min-w-[700px] text-sm">
            <thead>
              <tr className="bg-[#222E68] text-white text-xs uppercase">
                <th className="py-3 px-4">Study Level</th>
                <th className="py-3 px-4">Duration</th>
                <th className="py-3 px-4">Academic Qualification</th>
                <th className="py-3 px-4">Indicative English level</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EEF0F4]">
              {STUDY_LEVELS.map((l) => (
                <tr key={l.slug}>
                  <td className="py-3 px-4 font-bold text-[#222E68]">
                    <Link href={`/study-levels/${l.slug}`} className="hover:underline">
                      {l.name}
                    </Link>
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
          <h2 className="text-xl font-bold text-[#222E68] mb-3">Documents you may need</h2>
          <ul className="list-disc pl-5 space-y-2 text-sm text-[#22283A]">
            {DOCS.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
          <Link href="/apply-now" className="btn-gold mt-6">
            Request Free Document Check
          </Link>
        </div>
      </div>
    </div>
  );
}
