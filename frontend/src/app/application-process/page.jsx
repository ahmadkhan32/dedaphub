import Link from 'next/link';
import { buildMetadata } from '@/lib/seo';
import { steps } from '@/data/steps';
export const metadata = buildMetadata({
  title: 'University application process',
  description: 'Plan your shortlist, check your documents and prepare to enrol in Malaysia.',
  path: '/application-process',
});
export default function ApplicationProcessPage() {
  return (
    <>
      <section className="banner">
        <div className="wrap">
          <h1>How to apply</h1>
          <p>
            Use these steps to plan your application. Your university will confirm its own deadlines and
            document requirements.
          </p>
        </div>
      </section>
      <ol className="wrap block-space cards">
        {steps.map(([title, detail, url], i) => (
          <li key={url} id={'step-' + (i + 1)} className="panel">
            <span className="pill">Step {i + 1}</span>
            <h2 className="step-heading">
              <Link href={url}>{title} ↗</Link>
            </h2>
            <p>{detail}</p>
          </li>
        ))}
      </ol>
    </>
  );
}
