import Link from 'next/link';
import { STUDY_LEVELS } from '@/data/portalData';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Study Levels in Malaysia (Foundation to PhD)',
  description: 'Compare Foundation, Diploma, Bachelor’s (BS), Master’s, and PhD pathways, durations, entry grades, and English requirements.',
  path: '/study-levels'
});

export default function StudyLevelsPage() {
  return (
    <div>
      <section className="bg-[#222E68] text-white py-12 border-b-4 border-b-[#CCA847]">
        <div className="dh-container">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">Study Levels in Malaysia</h1>
          <p className="text-[#E4E8F5] mt-2 max-w-2xl">
            From one-year Foundation bridge tracks through Diploma, BS/Honours, Master&apos;s, and PhD research degrees.
          </p>
        </div>
      </section>
      <section className="dh-container py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {STUDY_LEVELS.map((lvl) => (
          <article key={lvl.slug} className="bg-white border border-[#DFE3EC] rounded-lg p-6 flex flex-col">
            <span className="inline-block w-10 h-1 bg-[#CCA847] mb-3" />
            <h2 className="text-xl font-bold text-[#222E68]">{lvl.name}</h2>
            <p className="text-xs font-bold text-[#B08A35] mt-1">{lvl.typicalDuration}</p>
            <p className="text-sm text-[#22283A] mt-3 flex-1">{lvl.description}</p>
            <p className="text-xs text-[#5A6275] mt-4 pt-3 border-t border-[#EEF0F4]">
              <strong>Entry:</strong> {lvl.entrySummary}
            </p>
            <Link href={`/study-levels/${lvl.slug}`} className="btn-primary mt-5 text-xs">
              View Universities &amp; Fees
            </Link>
          </article>
        ))}
      </section>
    </div>
  );
}
