'use client';
import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { levelName } from '@/lib/catalogue';
const periods = { per_year: 'per year', per_semester: 'per semester', total_programme: 'total tuition' };
export default function FeeComparisonTable({ rows, showUniversityColumn = true }) {
  const [category, setCategory] = useState(''),
    [q, setQuery] = useState('');
  const filtered = rows.filter(
    (f) =>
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
  return (
    <div className="stack">
      {rows.length > 2 && (
        <div className="student-form">
          <label>
            Search fees
            <input
              type="search"
              placeholder="Programme or university"
              value={q}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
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
      <div className="fee-grid">
        {filtered.map((f, i) => {
          const format = (value) =>
            new Intl.NumberFormat('en-MY', { style: 'currency', currency: f.currency }).format(value);
          return (
            <article className="fee-item" key={i}>
              <span className="pill">
                {f.category === 'malaysian' ? 'Malaysian' : 'International'} · {f.academicYear}
              </span>
              {showUniversityColumn && <p className="mt-3">{f.universityName}</p>}
              <h3>{f.programme}</h3>
              <strong>
                {format(f.min)}
                {f.min !== f.max ? ' – ' + format(f.max) : ''}
              </strong>{' '}
              {periods[f.period]}
              <p>
                {levelName(f.level)} · Verified {f.verifiedAt}
              </p>
              {f.notes && <p>{f.notes}</p>}
              <a href={f.sourceUrl} target="_blank" rel="noreferrer">
                Official fee schedule <ExternalLink size={14} className="inline" />
              </a>
            </article>
          );
        })}
      </div>
      {!filtered.length && <p>No matching fees. Try a different subject or student category.</p>}
      <p className="note">
        Fees are shown as published for the stated year. Confirm taxes, other charges and your intake with the
        university before paying.
      </p>
    </div>
  );
}
