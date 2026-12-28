'use client';
import Link from 'next/link';
import { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { feeGroups, levelName } from '@/lib/catalogue';
import TuitionRates from './TuitionRates';

export default function TuitionFinder({ rows, hasAwards }) {
  const groups = feeGroups(rows);
  const universities = new Map(rows.map((f) => [f.universitySlug, f.universityName]));
  const [choice, setChoice] = useState('');
  const selected =
    groups.find((g) => g.key === choice) || groups.find((g) => g.amounts.length > 1) || groups[0];
  if (!selected) return null;
  const { fee, amounts } = selected;
  const programmes = groups.filter((g) => g.fee.universitySlug === fee.universitySlug);

  return (
    <section className="funding" aria-labelledby="funding-title">
      <div className="wrap block-space funding-layout">
        <div className="funding-intro">
          <div className="eyebrow">Study costs</div>
          <h2 id="funding-title">Check your tuition fees</h2>
          <p>
            Choose a university and programme to see published fees for the academic year shown. Check whether
            the price covers a semester, a year or the whole programme.
          </p>
          <div className="actions">
            <Link className="btn-gold" href="/fees">
              Compare all fees <ArrowRight size={17} />
            </Link>
            {hasAwards && (
              <Link className="third-link" href="/scholarships">
                Explore scholarships <ArrowUpRight size={17} />
              </Link>
            )}
          </div>
        </div>
        <div className="fee-group tuition-finder">
          <label>
            University
            <select
              value={fee.universitySlug}
              onChange={(e) => setChoice(groups.find((g) => g.fee.universitySlug === e.target.value).key)}
            >
              {[...universities].map(([slug, name]) => (
                <option value={slug} key={slug}>
                  {name}
                </option>
              ))}
            </select>
          </label>
          <label>
            Programme
            <select
              value={programmes.indexOf(selected)}
              onChange={(e) => setChoice(programmes[Number(e.target.value)].key)}
            >
              {programmes.map(({ key, fee: f, amounts }, index) => (
                <option value={index} key={key}>
                  {f.programme}
                  {programmes.some((g) => g.key !== key && g.fee.programme === f.programme)
                    ? ' · ' +
                      f.academicYear +
                      ' · ' +
                      f.period.replaceAll('_', ' ') +
                      (amounts.length === 1 ? ' · ' + f.category : '')
                    : ''}
                </option>
              ))}
            </select>
          </label>
          <div aria-live="polite" aria-atomic="true" className="tuition-result">
            <div className="tuition-heading">
              <span className="pill">
                {levelName(fee.level)} · {fee.academicYear}
              </span>
              <Link href={'/programmes/' + fee.programmeSlug}>
                Programme details <ArrowUpRight size={15} />
              </Link>
            </div>
            <TuitionRates fee={fee} amounts={amounts} />
          </div>
        </div>
      </div>
    </section>
  );
}
