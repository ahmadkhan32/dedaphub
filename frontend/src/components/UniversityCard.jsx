import Link from 'next/link';
import { ArrowUpRight, MapPin, CalendarDays } from 'lucide-react';
import { typeName } from '@/lib/catalogue';
export default function UniversityCard({ university: u, featured = false }) {
  return (
    <Link className="university-card" href={'/universities/' + u.slug}>
      <div className="campus">
        <img loading="lazy" src={u.poster} alt="" />
        <span>{typeName(u.type)}</span>
      </div>
      <div className="university-body">
        {featured && u.logo && <img loading="lazy" className="campus-logo" src={u.logo} alt="" />}
        <span>
          <MapPin size={15} />
          {u.city}, {u.country || 'Malaysia'}
        </span>
        <h3>{u.name}</h3>
        {featured && u.intakes.length > 0 && (
          <p className="campus-intakes">
            <CalendarDays size={16} aria-hidden="true" />
            <span>
              <b>Intake guide</b> {u.intakes.join(' · ')}
            </span>
          </p>
        )}
        <div>
          <span>{u.programmes.length} programmes</span>
          <ArrowUpRight size={19} />
        </div>
      </div>
    </Link>
  );
}
