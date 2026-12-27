'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { STUDY_LEVELS, formatFeeRange, formatMoney } from '@/data/portalData';

export default function FeeComparisonTable({ rows, showUniversityColumn = true }) {
  const [category, setCategory] = useState('international');
  const [level, setLevel] = useState('all');
  const [type, setType] = useState('all');

  const filtered = useMemo(() => {
    return rows.filter((r) => {
      if (category !== 'all' && r.category !== category) return false;
      if (level !== 'all' && r.level !== level) return false;
      if (type !== 'all' && r.universityType && r.universityType !== type) return false;
      return true;
    });
  }, [rows, category, level, type]);

  return (
    <div>
      <div className="bg-white border border-[#DFE3EC] rounded-lg p-4 mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Student Fee Category">
          {[
            { id: 'international', label: 'International Students' },
            { id: 'malaysian', label: 'Malaysian Citizens' },
            { id: 'all', label: 'Show Both' }
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={category === tab.id}
              onClick={() => setCategory(tab.id)}
              className={`px-4 py-2 rounded text-sm font-bold border transition-colors ${
                category === tab.id
                  ? 'bg-[#222E68] text-white border-[#222E68]'
                  : 'bg-white text-[#222E68] border-[#CBD2DF] hover:bg-[#F9F9F7]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            aria-label="Filter by study level"
            value={level}
            onChange={(e) => setLevel(e.target.value)}
            className="rounded border border-[#CBD2DF] px-3 py-2 text-sm bg-white text-[#22283A]"
          >
            <option value="all">All Levels</option>
            {STUDY_LEVELS.map((l) => (
              <option key={l.slug} value={l.slug}>
                {l.shortName}
              </option>
            ))}
          </select>

          {showUniversityColumn && (
            <select
              aria-label="Filter by institution type"
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="rounded border border-[#CBD2DF] px-3 py-2 text-sm bg-white text-[#22283A]"
            >
              <option value="all">All Institution Types</option>
              <option value="public">Public (IPTA)</option>
              <option value="private">Private (IPTS)</option>
              <option value="branch_campus">Branch Campus</option>
            </select>
          )}
        </div>
      </div>

      <div className="bg-[#FBF4DF] border border-[#CCA847] rounded-md px-4 py-3 text-xs text-[#5B4510] mb-5">
        <strong>Fee Transparency Notice:</strong> Malaysian and international student schedules differ substantially. Private universities and international branch campuses apply <strong>6% Service Tax (SST)</strong> to non-Malaysian tuition (effective mid-2025). All values below are <em>estimated published ranges (2025/2026)</em> — verify the final written offer letter on each university&apos;s official fee page linked in the table.
      </div>

      <div className="overflow-x-auto bg-white border border-[#DFE3EC] rounded-lg">
        <table className="w-full text-left border-collapse min-w-[780px]">
          <thead>
            <tr className="bg-[#222E68] text-white text-xs uppercase tracking-wider">
              {showUniversityColumn && <th className="py-3 px-4">University</th>}
              <th className="py-3 px-4">Level</th>
              <th className="py-3 px-4">Programme Track</th>
              <th className="py-3 px-4">Student Category</th>
              <th className="py-3 px-4">Estimated Tuition</th>
              <th className="py-3 px-4">Reg. Fee</th>
              <th className="py-3 px-4">SST (Intl)</th>
              <th className="py-3 px-4">Source / Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EEF0F4] text-sm">
            {filtered.map((r, i) => (
              <tr key={`${r.universitySlug || 'u'}-${r.level}-${r.category}-${i}`} className="hover:bg-[#F9F9F7]">
                {showUniversityColumn && (
                  <td className="py-3 px-4 font-semibold text-[#222E68]">
                    <Link href={`/university/${r.universitySlug}`} className="hover:text-[#B08A35]">
                      {r.universityName}
                    </Link>
                    <span className="block text-[11px] font-normal text-[#5A6275] capitalize">
                      {r.universityType?.replace('_', ' ')} &bull; {r.city}
                    </span>
                  </td>
                )}
                <td className="py-3 px-4 capitalize font-medium text-[#22283A]">{r.level}</td>
                <td className="py-3 px-4">
                  <span className="font-medium text-[#22283A]">{r.programme}</span>
                  {r.notes && <span className="block text-xs text-[#5A6275] mt-0.5">{r.notes}</span>}
                </td>
                <td className="py-3 px-4">
                  <span
                    className={`inline-block text-[11px] font-bold uppercase px-2 py-0.5 rounded ${
                      r.category === 'international'
                        ? 'bg-[#E9ECF5] text-[#222E68]'
                        : 'bg-[#F4F5F8] text-[#454D60]'
                    }`}
                  >
                    {r.category}
                  </span>
                </td>
                <td className="py-3 px-4 font-bold text-[#222E68] whitespace-nowrap">{formatFeeRange(r)}</td>
                <td className="py-3 px-4 text-xs text-[#5A6275] whitespace-nowrap">
                  {r.regFee ? formatMoney(r.regFee, r.currency === 'USD' ? 'MYR' : r.currency) : '—'}
                </td>
                <td className="py-3 px-4 text-xs">
                  {r.sst ? (
                    <span className="font-bold text-[#8A3B12]">+6% SST</span>
                  ) : (
                    <span className="text-[#5A6275]">No SST</span>
                  )}
                </td>
                <td className="py-3 px-4 text-xs">
                  {r.sourceUrl ? (
                    <a
                      href={r.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#222E68] font-semibold underline hover:text-[#B08A35]"
                    >
                      Official Page
                    </a>
                  ) : (
                    'Official Bursary'
                  )}
                  <span className="block text-[10px] uppercase text-[#5A6275] mt-0.5">Estimated Range</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-[#5A6275] mt-3">
        Showing {filtered.length} fee schedule row{filtered.length === 1 ? '' : 's'}.
      </p>
    </div>
  );
}
