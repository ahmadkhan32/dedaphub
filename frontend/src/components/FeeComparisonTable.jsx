'use client';
import Link from 'next/link';
import { useState } from 'react';
import TuitionRates from './TuitionRates';
import { levelName, feeGroups } from '@/lib/catalogue';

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
              <TuitionRates fee={f} amounts={amounts} />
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
