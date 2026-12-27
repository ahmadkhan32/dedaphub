'use client';
import { useState } from 'react';
import { countryMatches } from '@/lib/countries';
export default function CountryDirectory({ rows }) {
  const [query, setQuery] = useState('');
  const matches = rows.filter((c) => countryMatches(c, query));
  return (
    <div className="stack">
      <input
        className="country-search"
        type="search"
        aria-label="Find a country"
        placeholder="Search name, ISO or dialing code"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <p>{matches.length} results</p>
      <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8">
        {matches.map((c) => (
          <li key={c.iso} className="flex gap-3 py-3 border-b border-gray-200">
            <b>{c.iso}</b>
            {c.name}
            <span className="ml-auto">{c.dial || 'International'}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
