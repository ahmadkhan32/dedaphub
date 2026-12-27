import { portal } from '@/lib/wordpress';
import UniversityExplorer from './UniversityExplorer';
import Link from 'next/link';

export default async function UniversityDirectory({ title, description, type = 'all' }) {
  const { universities } = await portal();
  const cards = universities
    .filter((u) => type === 'all' || u.type === type)
    .map(({ slug, name, city, country, state, shortName, description, type, poster, programmes }) => ({
      slug,
      name,
      city,
      country,
      state,
      shortName,
      description,
      type,
      poster,
      programmes: programmes.map(({ level }) => ({ level })),
    }));
  return (
    <>
      <section className="banner">
        <div className="wrap">
          {type !== 'all' && (
            <Link href="/universities" className="inline-block mb-4">
              ← All universities
            </Link>
          )}
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
      </section>
      <section className="wrap block-space">
        <UniversityExplorer universities={cards} fixedType={type !== 'all'} />
      </section>
    </>
  );
}
