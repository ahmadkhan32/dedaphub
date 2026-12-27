import Link from 'next/link';
import { portal } from '@/lib/wordpress';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'About DedaHub Education Consultancy',
  description:
    'About DedaHub — an independent Malaysia university admission and transparent fee portal covering Public, Private, and Branch Campuses.',
  path: '/about',
});

export default async function AboutPage() {
  const { settings } = await portal();
  return (
    <div>
      <section className="bg-[#222E68] text-white py-12 border-b-4 border-b-[#CCA847]">
        <div className="dh-container">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">About DedaHub</h1>
          <p className="text-[#E4E8F5] mt-2 max-w-2xl">
            Helping students navigate Malaysian higher education with accurate, source-attributed university
            and tuition fee data.
          </p>
        </div>
      </section>
      <div className="dh-container py-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 bg-white border border-[#DFE3EC] rounded-lg p-6 sm:p-8 space-y-4 text-sm leading-relaxed text-[#22283A]">
          <h2 className="text-xl font-bold text-[#222E68]">Our Mission</h2>
          <p>
            <strong>DedaHub Education Consultancy</strong> helps students compare Malaysian universities. Each
            published tuition figure identifies the programme, year, student category and official schedule.
            Where a figure is missing, consult the university directly.
          </p>
          <p>
            Whether you are exploring Foundation, Diploma, Bachelor&apos;s (BS), Master&apos;s, or PhD
            admissions across public research universities (IPTA), private universities (IPTS), or
            UK/Australian branch campuses, DedaHub provides direct human counselling via WhatsApp at{' '}
            <strong>{settings.phone}</strong>.
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <Link href="/universities" className="btn-primary">
              Browse Universities
            </Link>
            <a href={settings.github} target="_blank" rel="noopener noreferrer" className="btn-outline-navy">
              View GitHub Project
            </a>
          </div>
        </div>
        <aside className="bg-white border border-[#DFE3EC] rounded-lg p-6 flex flex-col items-center text-center justify-center">
          <img src={settings.logo || '/logos/dedaphub.webp'} alt="DedaHub" className="w-56 h-auto mb-5" />
          <Link href="/contact" className="text-link">
            Contact our team →
          </Link>
        </aside>
      </div>
    </div>
  );
}
