'use client';
import Link from 'next/link';
import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { levelName, feeGroups } from '@/lib/catalogue';

const periods = { per_year: 'Per year', per_semester: 'Per semester', total_programme: 'Total tuition' };
export default function FeeComparisonTable({ rows, showUniversityColumn = true }) {
  const [category, setCategory] = useState(''),
    [level, setLevel] = useState(''),
    [q, setQuery] = useState('');
  const levels = [...new Set(rows.map((f) => f.level))];
  const filtered = rows.filter(
    (f) =>
      (!level || level === f.level) &&
      (!category || f.category === category) &&
      (f.universityName + ' ' + f.programme).toLowerCase().includes(q.toLowerCase().trim()),
  );
  if (!rows.length)
    return (
      <p className="note">
        No published tuition figure has been verified for this selection. Check the university’s latest
        schedule for your intake.
      </p>
    );
  const groups = feeGroups(filtered);
  return (
    <div className="stack">
      {rows.length > 2 && (
        <div className="student-form fee-filters">
          <label>
            Search fees
            <input
              type="search"
              placeholder="Programme or university"
              value={q}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
          {levels.length > 1 && (
            <label>
              Study level
              <select value={level} onChange={(e) => setLevel(e.target.value)}>
                <option value="">All levels</option>
                {levels.map((key) => (
                  <option key={key} value={key}>
                    {levelName(key)}
                  </option>
                ))}
              </select>
            </label>
          )}
          <label>
            Student category
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="">All students</option>
              <option value="international">International</option>
              <option value="malaysian">Malaysian</option>
            </select>
          </label>
        </div>
      )}
      {rows.length > 2 && (
        <div role="status" className="note">
          {groups.length} fee {groups.length === 1 ? 'schedule' : 'schedules'} · {filtered.length}{' '}
          {filtered.length === 1 ? 'price' : 'prices'}
        </div>
      )}
      <div className="fee-grid">
        {groups.map(({ key, fee: f, amounts }) => {
          const format = new Intl.NumberFormat('en-MY', { style: 'currency', currency: f.currency }).format;
          return (
            <article className="fee-group" key={key}>
              <span className="pill">
                {levelName(f.level)} · {f.academicYear}
              </span>
              {showUniversityColumn && (
                <p className="mt-3">
                  <Link href={'/universities/' + f.universitySlug}>{f.universityName}</Link>
                </p>
              )}
              <h3>
                {showUniversityColumn ? (
                  <Link href={'/programmes/' + f.programmeSlug}>{f.programme}</Link>
                ) : (
                  f.programme
                )}
              </h3>
              <div className="rates">
                {amounts.map((a) => (
                  <div className="fee-item" key={a.category}>
                    <span>{a.category === 'malaysian' ? 'Malaysian' : 'International'}</span>
                    <strong>
                      {format(a.min)}
                      {a.min !== a.max ? ' – ' + format(a.max) : ''}
                    </strong>
                  </div>
                ))}
              </div>
              <p>
                {periods[f.period]} · Verified <time dateTime={f.verifiedAt}>{f.verifiedAt}</time>
              </p>
              {f.notes && <p>{f.notes}</p>}
              <a className="source" href={f.sourceUrl} target="_blank" rel="noreferrer">
                Official fee schedule <ExternalLink size={14} className="inline" />
              </a>
            </article>
          );
        })}
      </div>
      {!filtered.length && (
        <button
          className="text-link"
          onClick={() => {
            setLevel('');
            setCategory('');
            setQuery('');
          }}
        >
          No matching fees. Clear filters
        </button>
      )}
      <p className="note">
        Fees are shown as published for the stated year. Confirm taxes, other charges and your intake with the
        university before paying.
      </p>
    </div>
  );
}
