import { portal } from '@/lib/wordpress';
import { plannerData } from '@/lib/planner-data';
import Link from 'next/link';
import StudentTool from './StudentTool';

export default async function StudyToolsPage({kind,title,description}) {
  const data=plannerData(await portal());
  return <><section className="banner"><div className="wrap"><div className="eyebrow">Student planning</div><h1>{title}</h1><p>{description}</p></div></section><section className="wrap block-space"><StudentTool data={data} kind={kind}/><div className="tool-links mt-6"><Link href="/programmes">Browse programmes</Link><Link href="/enquiry">Request guidance</Link><Link href="/intakes">Check intakes</Link></div></section></>;
}
