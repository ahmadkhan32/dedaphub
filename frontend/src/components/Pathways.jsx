'use client';
import Link from 'next/link';
import { useState } from 'react';
import { ArrowRight } from 'lucide-react';

export default function Pathways({ levels, subjects }) {
  const [bySubject, choose] = useState(false);
  return (
    <section className="pathways">
      <div className="wrap block-space">
        <div className="section-title">
          <div>
            <div className="eyebrow">Academic pathways</div>
            <h2>{bySubject ? 'Explore fields of study' : 'Choose your study level'}</h2>
          </div>
          {subjects.length > 0 && (
            <div role="group" aria-label="Browse programmes by" className="switcher">
              <button aria-pressed={!bySubject} onClick={() => choose(false)}>
                Study level
              </button>
              <button aria-pressed={bySubject} onClick={() => choose(true)}>
                Subject
              </button>
            </div>
          )}
        </div>
        <div className={bySubject ? 'levels subjects' : 'levels'}>
          {(bySubject ? subjects : levels).map(({ href, name, count }) => (
            <Link key={href} href={href}>
              <span>
                {name}
                <small>
                  {count} {count === 1 ? 'programme' : 'programmes'}
                </small>
              </span>
              <ArrowRight size={18} />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
