import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { levelName } from '@/lib/catalogue';
export default function ProgrammeCard({ programme: p }) {
  return (
    <Link className="program-row" href={'/programmes/' + p.slug}>
      <div>
        <span className="pill">{levelName(p.level)}</span>
        <h3>{p.name}</h3>
        <p>
          {[p.universityName, p.city, p.durationMonths ? p.durationMonths + ' months' : '']
            .filter(Boolean)
            .join(' · ')}
        </p>
      </div>
      <ArrowUpRight />
    </Link>
  );
}
