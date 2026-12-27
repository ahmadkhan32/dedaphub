'use client';

import { useState, useMemo } from 'react';
import { STUDY_LEVELS } from '@/data/portalData';
import UniversityCard from './UniversityCard';

export default function UniversityExplorer({ universities, fixedType = false }) {
  const [query, setQuery] = useState('');
  const [type, setType] = useState('all');
  const [level, setLevel] = useState('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return universities.filter((u) => {
      if (type !== 'all' && u.type !== type) return false;
      if (level !== 'all' && !u.programmes.some((f) => f.level === level)) return false;
      if (q) {
        const hay = `${u.name} ${u.shortName} ${u.city} ${u.state} ${u.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [universities, query, type, level]);

  return (
    <div>
      <div className="bg-white border border-[#DFE3EC] rounded-lg p-5 mb-8 grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className={fixedType ? 'md:col-span-3' : 'md:col-span-2'}>
          <label htmlFor="uni-search" className="block text-xs font-bold text-[#222E68] uppercase mb-1.5">
            Search University or City
          </label>
          <input
            id="uni-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="University name, abbreviation or city"
            className="w-full rounded border border-[#CBD2DF] px-3 py-2 text-sm text-[#22283A] focus:border-[#222E68]"
          />
        </div>
        {!fixedType && (
          <div>
            <label htmlFor="uni-type" className="block text-xs font-bold text-[#222E68] uppercase mb-1.5">
              Institution Type
            </label>
            <select
              id="uni-type"
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full rounded border border-[#CBD2DF] px-3 py-2 text-sm text-[#22283A] bg-white"
            >
              <option value="all">All Types ({universities.length})</option>
              <option value="public">Public Universities (IPTA)</option>
              <option value="private">Private Universities (IPTS)</option>
              <option value="branch_campus">Branch campuses</option>
            </select>
          </div>
        )}
        <div>
          <label htmlFor="uni-level" className="block text-xs font-bold text-[#222E68] uppercase mb-1.5">
            Study Level
          </label>
          <select
            id="uni-level"
            value={level}
            onChange={(e) => setLevel(e.target.value)}
            className="w-full rounded border border-[#CBD2DF] px-3 py-2 text-sm text-[#22283A] bg-white"
          >
            <option value="all">All Study Levels</option>
            {STUDY_LEVELS.map((l) => (
              <option key={l.slug} value={l.slug}>
                {l.shortName}
              </option>
            ))}
          </select>
        </div>
      </div>

      <p className="text-sm text-[#5A6275] mb-5">
        Showing <strong className="text-[#222E68]">{filtered.length}</strong> of {universities.length}{' '}
        universities.
      </p>

      {filtered.length ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((u) => (
            <UniversityCard key={u.slug} university={u} />
          ))}
        </div>
      ) : (
        <div className="bg-white border border-[#DFE3EC] rounded-lg p-10 text-center">
          <p className="text-[#222E68] font-bold">No universities match your filters.</p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setType('all');
              setLevel('all');
            }}
            className="btn-outline-navy mt-4"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}
