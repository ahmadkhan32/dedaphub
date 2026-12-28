'use client';
import Link from 'next/link';
import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  School,
  ScrollText,
  GraduationCap,
  LibraryBig,
  Microscope,
} from 'lucide-react';

const guides = {
  foundation: [
    School,
    'Preparing for a degree',
    'If you’re finishing secondary school, start with the degree you want. Check which foundation subjects it accepts and the grades you’ll need to progress.',
  ],
  diploma: [
    ScrollText,
    'Building practical skills',
    'Compare practical modules and work placements. If you plan to continue to a degree, ask the university which diploma credits it will recognise.',
  ],
  bachelor: [
    GraduationCap,
    'Choosing an undergraduate degree',
    'Compare first-year modules and the specialisations you can choose later. Check the subject and grade requirements for your qualification.',
  ],
  masters: [
    LibraryBig,
    'Choosing a postgraduate route',
    'Compare taught modules with independent research. Check whether your preferred programme asks for work experience or a research proposal.',
  ],
  phd: [
    Microscope,
    'Finding a research supervisor',
    'Outline your research question and look for academics working in that area. Ask the faculty when to contact a supervisor and how to submit your proposal.',
  ],
};

export default function Pathways({ levels, subjects }) {
  const [bySubject, choose] = useState(false);
  const [selection, select] = useState('');
  const options = bySubject ? subjects : levels;
  const current = options.find((item) => item.slug === selection) || options[0];
  const [, title, advice] = guides[current.slug] || [BookOpen, current.name, current.summary];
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
        <div
          className={bySubject ? 'levels subjects' : 'levels'}
          role="group"
          aria-label={bySubject ? 'Fields of study' : 'Study levels'}
        >
          {options.map(({ slug, name, count }) => {
            const Icon = guides[slug]?.[0] || BookOpen;
            return (
              <button key={slug} aria-pressed={current.slug === slug} onClick={() => select(slug)}>
                <Icon size={25} strokeWidth={1.65} />
                <span>
                  {name}
                  <small>
                    {count} {count === 1 ? 'programme' : 'programmes'}
                  </small>
                </span>
              </button>
            );
          })}
        </div>
        <div className="pathway-detail" aria-live="polite" aria-atomic="true">
          <div>
            <h3>{title}</h3>
            <p>{advice}</p>
            <div className="pathway-links">
              {!bySubject && current.count > 0 && (
                <Link className="text-link" href={'/programmes?level=' + current.slug}>
                  View programmes <ArrowRight size={16} />
                </Link>
              )}
              <Link className="text-link" href={current.href}>
                {bySubject ? 'Explore this subject' : 'Study level guide'} <ArrowRight size={16} />
              </Link>
            </div>
          </div>
          {current.examples.length > 0 && (
            <div className="programme-examples">
              {current.examples.map(({ slug, name, universityName, durationMonths }) => (
                <Link href={'/programmes/' + slug} key={slug}>
                  <span>
                    {name}
                    <small>
                      {universityName}
                      {durationMonths > 0 && ' · ' + durationMonths + ' months'}
                    </small>
                  </span>
                  <ArrowUpRight size={19} />
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
