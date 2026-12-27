import { STUDY_LEVELS, getAllFlattenedFees } from '@/data/portalData';
import { buildMetadata } from '@/lib/seo';
import FeeComparisonTable from '@/components/FeeComparisonTable';
import AdmissionForm from '@/components/AdmissionForm';

export function generateStudyLevelMetadata(slug) {
  const lvl = STUDY_LEVELS.find((l) => l.slug === slug);
  return buildMetadata({
    title: `${lvl.name} in Malaysia — Fees & Admission`,
    description: lvl.description,
    path: `/study-levels/${slug}`
  });
}

export default function StudyLevelView({ slug }) {
  const lvl = STUDY_LEVELS.find((l) => l.slug === slug);
  const feeRows = getAllFlattenedFees().filter((r) => r.level === slug);

  return (
    <div>
      <section className="bg-[#222E68] text-white py-12 border-b-4 border-b-[#CCA847]">
        <div className="dh-container">
          <span className="text-xs font-bold uppercase tracking-wider text-[#CCA847]">Academic Pathway</span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white mt-1">{lvl.name}</h1>
          <p className="text-[#E4E8F5] mt-2 max-w-2xl">{lvl.description}</p>
        </div>
      </section>

      <div className="dh-container py-12 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border border-[#DFE3EC] rounded-lg p-5">
            <h2 className="text-xs font-bold uppercase text-[#B08A35]">Typical Duration</h2>
            <p className="text-sm font-bold text-[#222E68] mt-1">{lvl.typicalDuration}</p>
          </div>
          <div className="bg-white border border-[#DFE3EC] rounded-lg p-5">
            <h2 className="text-xs font-bold uppercase text-[#B08A35]">Academic Entry</h2>
            <p className="text-sm text-[#22283A] mt-1">{lvl.entrySummary}</p>
          </div>
          <div className="bg-white border border-[#DFE3EC] rounded-lg p-5">
            <h2 className="text-xs font-bold uppercase text-[#B08A35]">English Requirement</h2>
            <p className="text-sm text-[#22283A] mt-1">{lvl.englishSummary}</p>
          </div>
        </div>

        <section>
          <h2 className="text-2xl font-extrabold text-[#222E68] mb-4">
            University-Wise {lvl.shortName} Fee Comparison
          </h2>
          <FeeComparisonTable rows={feeRows} showUniversityColumn={true} />
        </section>

        <section>
          <h2 className="text-2xl font-extrabold text-[#222E68] mb-4">Apply for {lvl.shortName} in Malaysia</h2>
          <AdmissionForm defaultType="application" />
        </section>
      </div>
    </div>
  );
}
