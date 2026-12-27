import { portal } from '@/lib/wordpress';
import { COURSES, STUDY_LEVELS } from '@/data/portalData';
import ProgrammeCard from '@/components/ProgrammeCard';
import Link from 'next/link';
export const metadata = { title: 'Find your programme | DedaHub' };
export default async function Programmes({ searchParams }) {
  const { programmes } = await portal();
  const { q = '', level = '', type = '' } = await searchParams;
  const search = String(q).toLowerCase().trim();
  const matches = programmes.filter(
    (p) =>
      (!type || type === p.type) &&
      (!level || level === p.level) &&
      [p.name, p.universityName, p.city, COURSES.find((c) => c.slug === p.course)?.name, p.universitySlug]
        .join(' ')
        .toLowerCase()
        .includes(search),
  );
  return (
    <>
      <section className="banner">
        <div className="wrap">
          <h1>Find your programme</h1>
          <p>Choose a subject, compare study levels and see which universities offer your course.</p>
        </div>
      </section>
      <section className="wrap block-space">
        <form className="panel filters" action="/programmes">
          <label>
            Subject or university
            <input name="q" type="search" defaultValue={q} placeholder="Computer science, business…" />
          </label>
          <label>
            Study level
            <select name="level" defaultValue={level}>
              <option value="">All levels</option>
              {STUDY_LEVELS.map((l) => (
                <option value={l.slug} key={l.slug}>
                  {l.shortName}
                </option>
              ))}
            </select>
          </label>
          <label>
            University type
            <select name="type" defaultValue={type}>
              <option value="">All universities</option>
              <option value="public">Public</option>
              <option value="private">Private</option>
              <option value="branch_campus">Branch campus</option>
            </select>
          </label>
          <button className="btn-primary">Search</button>
        </form>
        <div className="stack">
          <p>
            {matches.length} programmes found ·{' '}
            <Link href="/programmes" className="underline">
              Clear filters
            </Link>
          </p>
          {matches.map((p) => (
            <ProgrammeCard key={p.slug} programme={p} />
          ))}
        </div>
      </section>
    </>
  );
}
