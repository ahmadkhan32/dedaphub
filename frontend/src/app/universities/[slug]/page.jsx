import { notFound } from 'next/navigation';
import Link from 'next/link';
import { portal } from '@/lib/wordpress';
import { typeName } from '@/lib/catalogue';
import UniversityVideo from '@/components/UniversityVideo';
import FeeComparisonTable from '@/components/FeeComparisonTable';
import ProgrammeCard from '@/components/ProgrammeCard';
import AdmissionForm from '@/components/AdmissionForm';
import { buildMetadata } from '@/lib/seo';

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const u = (await portal()).universities.find((u) => u.slug === slug);
  return u ? buildMetadata({ title: u.name, description: u.description, path: '/universities/' + slug }) : {};
}
export default async function University({ params }) {
  const { slug } = await params;
  const u = (await portal()).universities.find((u) => u.slug === slug);
  if (!u) notFound();
  const area =
    ['asia-pacific-university', 'heriot-watt-university-malaysia'].includes(slug) &&
    u.poster.startsWith('/images/campuses/');
  return (
    <>
      <section className="banner profile">
        <UniversityVideo university={u} />
        <div className="wrap">
          {u.logo && (
            <img
              className={
                'identity ' +
                (['sunway-university', 'universiti-sains-malaysia'].includes(slug) ? 'reverse' : '')
              }
              src={u.logo}
              alt={u.name + ' logo'}
            />
          )}
          <h1>{u.name}</h1>
          <p>{[typeName(u.type), u.city, u.state, u.country || 'Malaysia'].filter(Boolean).join(' · ')}</p>
          <div className="actions">
            <Link className="btn-gold" href={'/apply-now?university=' + u.slug}>
              Apply Now
            </Link>
            <a className="btn-outline-white" href="#enquiry">
              Enquire
            </a>
          </div>
          {area && (
            <small className="block mt-5">
              Location view · {slug.startsWith('asia-') ? 'Bukit Jalil' : 'Putrajaya'}
            </small>
          )}
        </div>
      </section>
      <section className="wrap block-space detail">
        <div className="stack">
          <h2>University overview</h2>
          <p>{u.description}</p>
          {u.campuses.length > 0 && (
            <p>
              <b>Campuses</b> · {u.campuses.join(' · ')}
            </p>
          )}
          {u.website && (
            <a className="text-link" href={u.website}>
              Official university website ↗
            </a>
          )}
          <h2 className="mt-5">Programmes</h2>
          {u.programmes.map((p) => (
            <ProgrammeCard key={p.slug} programme={p} />
          ))}
          {!u.programmes.length && <p>Check the university catalogue for available courses.</p>}
          <h2 id="fees" className="mt-5">
            Tuition fees
          </h2>
          <FeeComparisonTable rows={u.fees} showUniversityColumn={false} />
          {u.officialFeeUrl && (
            <a href={u.officialFeeUrl} className="text-link">
              Check current fees ↗
            </a>
          )}
        </div>
        <aside className="stack">
          <div className="panel stack">
            <h3>Admission requirements &amp; intakes</h3>
            {u.admissions.map((a, i) => (
              <p key={i}>
                <b>{a.title}</b> {a.detail} {a.url && <a href={a.url}>Source</a>}
              </p>
            ))}
            <p>
              These examples cover individual courses. Check your qualifications and language test directly
              with {u.shortName || u.name}.
            </p>
            {u.intakes.map((t) => (
              <p key={t}>
                <b>{t}</b>
              </p>
            ))}
            <p>Confirm dates for your chosen course and entry year.</p>
            <h3>Scholarships</h3>
            {u.scholarships.map((s) => (
              <p key={s.slug}>
                <b>{s.name}</b>
                <br />
                {s.criteria} {s.deadline} {s.sourceUrl && <a href={s.sourceUrl}>Check eligibility ↗</a>}
              </p>
            ))}
            <Link href="/scholarships" className="text-link">
              Browse scholarships →
            </Link>
          </div>
          <div className="stack" id="enquiry">
            <h2>Ask about {u.shortName || u.name}</h2>
            <AdmissionForm defaultUniversity={u.name} />
          </div>
        </aside>
      </section>
    </>
  );
}
