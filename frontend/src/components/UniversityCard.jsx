import Link from 'next/link';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { typeName } from '@/lib/catalogue';
export default function UniversityCard({ university: u }) {
  return (
    <Link className="university-card" href={'/universities/' + u.slug}>
      <div className="campus">
        <img loading="lazy" src={u.poster} alt="" />
        <span>{typeName(u.type)}</span>
      </div>
      <div className="university-body">
        <span>
          <MapPin size={15} />
          {u.city}, {u.country || 'Malaysia'}
        </span>
        <h3>{u.name}</h3>
        <div>
          <span>{u.programmes.length} programmes</span>
          <ArrowUpRight size={19} />
        </div>
      </div>
    </Link>
  );
}
