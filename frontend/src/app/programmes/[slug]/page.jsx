import { notFound } from 'next/navigation';
import Link from 'next/link';
import { portal } from '@/lib/wordpress';
import { levelName } from '@/lib/catalogue';
import FeeComparisonTable from '@/components/FeeComparisonTable';
import AdmissionForm from '@/components/AdmissionForm';
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = (await portal()).programmes.find((p) => p.slug === slug);
  return { title: p ? p.name + ' | ' + p.universityName : 'Programme not found' };
}
export default async function Programme({ params }) {
  const { slug } = await params;
  const { programmes, universities } = await portal();
  const p = programmes.find((x) => x.slug === slug);
  if (!p) notFound();
  const u = universities.find((x) => x.slug === p.universitySlug);
  return (
    <>
      <div className="banner">
        <div className="wrap">
          <Link href={'/universities/' + u.slug}>← {u.name}</Link>
          <h1 className="mt-5">{p.name}</h1>
          <p>
            {[levelName(p.level), p.durationMonths ? p.durationMonths + ' months' : '', u.city]
              .filter(Boolean)
              .join(' · ')}
          </p>
          <a className="btn-gold" href="#apply">
            Apply Now
          </a>
        </div>
      </div>
      <section className="wrap block-space detail">
        <div className="stack">
          {p.description && <p>{p.description}</p>}
          <h2>Admission requirements</h2>
          <p>
            {[p.entry, p.english].filter(Boolean).join(' ') ||
              'Check the course page for accepted qualifications, subject prerequisites and English requirements for your intake.'}
          </p>
          {u.website && (
            <a className="text-link" href={p.url || u.website}>
              University admissions ↗
            </a>
          )}
          {u.intakes.length > 0 && (
            <p>University intake guide · {u.intakes.join(' · ')}. Confirm availability for this course.</p>
          )}
          <div className="tool-links"><Link href={'/study-cost?programme='+encodeURIComponent(p.slug)}>Calculate study costs</Link><Link href="/eligibility">Check study options</Link><Link href="/compare">Compare programmes</Link></div>
          <h2>Tuition fees</h2>
          <FeeComparisonTable
            showUniversityColumn={false}
            rows={u.fees.filter((f) => f.programmeSlug === p.slug)}
          />
          {u.officialFeeUrl &&
            !u.fees.some((f) => f.programmeSlug === p.slug && f.sourceUrl === u.officialFeeUrl) && (
              <a className="text-link" href={u.officialFeeUrl}>
                Check the university schedule ↗
              </a>
            )}
        </div>
        <div id="apply" className="stack">
          <h2>Apply now</h2>
          <AdmissionForm
            defaultType="application"
            defaultUniversity={u.name}
            defaultCourse={p.name}
            defaultLevel={p.level}
          />
        </div>
      </section>
    </>
  );
}
