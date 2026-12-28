import { ExternalLink } from 'lucide-react';

const periods = { per_year: 'Per year', per_semester: 'Per semester', total_programme: 'Total tuition' };
export default function TuitionRates({ fee: f, amounts }) {
  const format = new Intl.NumberFormat('en-MY', { style: 'currency', currency: f.currency }).format;
  return (
    <>
      <div className="rates">
        {amounts.map((a) => (
          <div className="fee-item" key={a.category}>
            <span>{a.category === 'malaysian' ? 'Malaysian' : 'International'}</span>
            <strong>
              {format(a.min)}
              {a.min !== a.max ? ' – ' + format(a.max) : ''}
            </strong>
          </div>
        ))}
      </div>
      <p>
        {periods[f.period]} · Verified <time dateTime={f.verifiedAt}>{f.verifiedAt}</time>
      </p>
      {f.notes && <p>{f.notes}</p>}
      <a className="source" href={f.sourceUrl} target="_blank" rel="noreferrer">
        Official fee schedule <ExternalLink size={14} className="inline" />
      </a>
    </>
  );
}
