import { portal } from '@/lib/wordpress';
import Link from 'next/link';

import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Malaysia University Intake Dates (2026)',
  description:
    'Intake months across Malaysian public research universities, private universities, and international branch campuses.',
  path: '/intakes',
});

export default async function IntakesPage() {
  const { universities: UNIVERSITIES, programmes } = await portal();
  return (
    <div>
      <section className="bg-[#222E68] text-white py-12 border-b-4 border-b-[#CCA847]">
        <div className="dh-container">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">Intake Dates</h1>
          <p className="text-[#E4E8F5] mt-2 max-w-2xl">
            Check intake availability with your university. Courses and application deadlines vary.
          </p>
        </div>
      </section>
      <section className="dh-container py-12">
        <div className="overflow-x-auto bg-white border border-[#DFE3EC] rounded-lg">
          <table className="w-full text-left border-collapse min-w-[640px] text-sm">
            <thead>
              <tr className="bg-[#222E68] text-white text-xs uppercase">
                <th className="py-3 px-4">University</th>
                <th className="py-3 px-4">Type</th>
                <th className="py-3 px-4">City</th>
                <th className="py-3 px-4">Intake guide</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EEF0F4]">
              {UNIVERSITIES.map((u) => (
                <tr key={u.slug} className="hover:bg-[#F9F9F7]">
                  <td className="py-3 px-4 font-bold text-[#222E68]">
                    <Link href={`/university/${u.slug}`} className="hover:underline">
                      {u.name}
                    </Link>
                  </td>
                  <td className="py-3 px-4 capitalize">{u.type.replace('_', ' ')}</td>
                  <td className="py-3 px-4">{u.city}</td>
                  <td className="py-3 px-4">{u.intakes.join(' • ')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
