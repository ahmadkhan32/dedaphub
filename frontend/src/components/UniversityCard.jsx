import Link from 'next/link';
import { getStartingFeeForUni } from '@/data/portalData';

const TYPE_META = {
  public: { label: 'Public (IPTA)', cls: 'bg-[#E9ECF5] text-[#222E68]' },
  private: { label: 'Private (IPTS)', cls: 'bg-[#FBF4DF] text-[#7C5F16] border border-[#CCA847]' },
  branch_campus: { label: 'Branch Campus', cls: 'bg-[#222E68] text-white' }
};

export default function UniversityCard({ university }) {
  const badge = TYPE_META[university.type] || TYPE_META.private;
  const intlFrom = getStartingFeeForUni(university, 'international');
  const myFrom = getStartingFeeForUni(university, 'malaysian');

  return (
    <article className="bg-white border border-[#DFE3EC] rounded-lg p-6 flex flex-col h-full hover:border-[#222E68] transition-colors">
      <div className="flex items-start justify-between gap-3 mb-3">
        <span className={`inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded ${badge.cls}`}>
          {badge.label}
        </span>
        <span className="text-xs font-semibold text-[#5A6275]">Est. {university.established}</span>
      </div>

      <h3 className="text-lg font-bold text-[#222E68] leading-snug">{university.name}</h3>
      <p className="text-xs text-[#5A6275] mt-1">
        {university.city}, {university.state} &bull; Malaysia
      </p>

      <p className="text-sm text-[#22283A] mt-3 line-clamp-3 flex-1">{university.description}</p>

      <div className="mt-4 pt-4 border-t border-[#EEF0F4] grid grid-cols-2 gap-3 text-xs">
        <div className="bg-[#F9F9F7] border border-[#E6E9F0] rounded p-2.5">
          <span className="block text-[#5A6275] font-medium">International from</span>
          <strong className="text-[#222E68] text-sm">{intlFrom}</strong>
        </div>
        <div className="bg-[#F9F9F7] border border-[#E6E9F0] rounded p-2.5">
          <span className="block text-[#5A6275] font-medium">Malaysian from</span>
          <strong className="text-[#222E68] text-sm">{myFrom}</strong>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {university.intakes.slice(0, 2).map((intake) => (
          <span key={intake} className="text-[11px] bg-[#F4F5F8] text-[#454D60] px-2 py-0.5 rounded">
            Intake: {intake}
          </span>
        ))}
      </div>

      <div className="mt-5 flex items-center gap-2">
        <Link href={`/university/${university.slug}`} className="btn-primary flex-1 text-xs py-2.5">
          Details
        </Link>
        <Link href={`/university/${university.slug}/fees`} className="btn-outline-navy flex-1 text-xs py-2.5">
          Fee Breakdown
        </Link>
      </div>
    </article>
  );
}
