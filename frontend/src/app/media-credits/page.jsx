import credits from '@/data/credits.json';
export default function Credits() {
  return (
    <div className="wrap block-space stack">
      <h1 className="headline">Media credits</h1>
      <p>
        Campus and location photographs from Wikimedia Commons are cropped and converted to WebP. Each
        photograph retains its listed licence. University logos identify their institutions and do not imply
        endorsement.
      </p>
      {credits.map((c) => (
        <p key={c.name}>
          <a className="underline" href={c.url}>
            {c.name}
          </a>{' '}
          · {c.author} ·{' '}
          <a
            className="underline"
            href={
              c.license === 'CC0'
                ? 'https://creativecommons.org/publicdomain/zero/1.0/'
                : 'https://creativecommons.org/licenses/' +
                  c.license.slice(3).toLowerCase().replace(' ', '/') +
                  '/'
            }
          >
            {c.license}
          </a>
        </p>
      ))}
      <h2>Student life and Kuala Lumpur</h2>
      <p>
        Illustrative stock footage under the{' '}
        <a className="underline" href="https://www.pexels.com/license/">
          Pexels licence
        </a>
        . These clips do not represent a specific institution.
      </p>
      {Object.entries({
        'Campus life': 7683405,
        'Lecture hall': 8198513,
        Library: 8199516,
        'Kuala Lumpur': 13454113,
        Graduation: 7945769,
      }).map(([name, id]) => (
        <a key={id} className="text-link" href={'https://www.pexels.com/video/' + id + '/'}>
          {name} ↗
        </a>
      ))}
    </div>
  );
}
