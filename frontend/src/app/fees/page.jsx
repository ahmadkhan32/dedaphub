import Link from 'next/link';
import FeeComparisonTable from '@/components/FeeComparisonTable';
import { portal } from '@/lib/wordpress';
export const metadata = { title: 'Programme tuition fees | DedaHub' };
export default async function Fees() {
  const { fees, universities } = await portal();
  return (
    <>
      <div className="banner">
        <div className="wrap">
          <h1>Tuition fees</h1>
          <p>
            Compare published tuition by programme and student category. Check the billing period before
            comparing amounts.
          </p>
        </div>
      </div>
      <section className="wrap block-space stack">
        <FeeComparisonTable rows={fees} />
        <h2 className="mt-8">University fee directories</h2>
        {universities
          .filter((u) => u.officialFeeUrl || u.website)
          .map((u) => (
            <a key={u.slug} href={u.officialFeeUrl || u.website} className="text-link">
              {u.name} ↗
            </a>
          ))}
        <Link className="btn-primary w-fit" href="/enquiry">
          Request a fee check
        </Link>
      </section>
    </>
  );
}
