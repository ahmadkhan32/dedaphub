import Link from 'next/link';
import {
  UNIVERSITIES,
  STUDY_LEVELS,
  COURSES,
  TESTIMONIALS,
  FAQS,
  EMGS_FEES_OFFICIAL,
  SITE_CONFIG
} from '@/data/portalData';
import UniversityCard from '@/components/UniversityCard';
import FaqAccordion from '@/components/FaqAccordion';
import AdmissionForm from '@/components/AdmissionForm';

const WORK_PROCESS = [
  { step: '01', title: 'Free Counselling', desc: 'Share your transcripts, preferred study level (Foundation–PhD), and budget range.' },
  { step: '02', title: 'University Shortlisting', desc: 'Compare Public (IPTA), Private (IPTS), and Branch Campus fees side by side.' },
  { step: '03', title: 'Application & Offer Letter', desc: 'Complete document checks, SOP/LOR support, and fast submission to partner universities.' },
  { step: '04', title: 'EMGS Visa & Pre-Departure', desc: 'Guidance through EMGS approval, eVAL issuance, MDAC form, and arrival briefing.' }
];

const WHY_CHOOSE = [
  {
    title: 'Transparent Fee Structure',
    desc: 'Every university separates International vs Malaysian tuition, billing periods, 6% SST notes, and EMGS statutory costs.'
  },
  {
    title: 'Public & Private Coverage',
    desc: 'Explore 6 top Malaysian public research universities, 6 private universities, and 3 UK/Australian branch campuses.'
  },
  {
    title: 'Foundation to PhD Support',
    desc: 'Dedicated admission guides, eligibility criteria, English requirements, and intake timelines for all 5 levels.'
  },
  {
    title: 'Direct WhatsApp Guidance',
    desc: `Speak directly with a DedaHub advisor on ${SITE_CONFIG.contactPhoneDisplay} for personalized university shortlisting.`
  }
];

export default function HomePage() {
  const featured = [
    UNIVERSITIES.find((u) => u.slug === 'universiti-malaya'),
    UNIVERSITIES.find((u) => u.slug === 'asia-pacific-university'),
    UNIVERSITIES.find((u) => u.slug === 'taylors-university'),
    UNIVERSITIES.find((u) => u.slug === 'universiti-teknologi-malaysia'),
    UNIVERSITIES.find((u) => u.slug === 'multimedia-university'),
    UNIVERSITIES.find((u) => u.slug === 'monash-university-malaysia')
  ].filter(Boolean);

  return (
    <div>
      {/* Hero Section — solid flat academic navy #222E68 + gold #CCA847 accent bar (zero gradients) */}
      <section className="bg-[#222E68] text-white border-b-[6px] border-b-[#CCA847]">
        <div className="dh-container py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <span className="inline-block bg-[#CCA847] text-[#151D44] text-xs font-extrabold uppercase tracking-wider px-3 py-1.5 rounded mb-5">
              Malaysia Higher Education Portal
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-white leading-tight">
              Malaysia Awaits — Compare Universities, Programmes &amp; Verified Fees
            </h1>
            <p className="text-[#E4E8F5] text-base sm:text-lg mt-5 max-w-2xl leading-relaxed">
              Your complete guide to Malaysian <strong>Public (IPTA)</strong>, <strong>Private (IPTS)</strong>, and{' '}
              <strong>International Branch Campuses</strong> — covering Foundation, Diploma, Bachelor&apos;s (BS), Master&apos;s, and PhD with separate International and Malaysian tuition breakdowns.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/universities" className="btn-gold">
                Explore Universities
              </Link>
              <Link href="/fees" className="btn-outline-white">
                Compare Tuition Fees
              </Link>
              <a href={SITE_CONFIG.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-outline-white">
                WhatsApp {SITE_CONFIG.contactPhoneDisplay}
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-[#151D44] border border-white/15 rounded-lg p-6">
              <h2 className="text-white text-lg font-bold mb-4 pb-3 border-b border-white/15">
                Quick Portal Snapshot
              </h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#222E68] border border-white/10 rounded p-4">
                  <span className="block text-2xl font-extrabold text-[#CCA847]">15</span>
                  <span className="text-xs text-[#D4DAE9]">Public, Private &amp; Branch Universities</span>
                </div>
                <div className="bg-[#222E68] border border-white/10 rounded p-4">
                  <span className="block text-2xl font-extrabold text-[#CCA847]">5 Levels</span>
                  <span className="text-xs text-[#D4DAE9]">Foundation through PhD</span>
                </div>
                <div className="bg-[#222E68] border border-white/10 rounded p-4">
                  <span className="block text-2xl font-extrabold text-[#CCA847]">70</span>
                  <span className="text-xs text-[#D4DAE9]">Mapped Degree Programmes</span>
                </div>
                <div className="bg-[#222E68] border border-white/10 rounded p-4">
                  <span className="block text-2xl font-extrabold text-[#CCA847]">128</span>
                  <span className="text-xs text-[#D4DAE9]">Intl vs Malaysian Fee Rows</span>
                </div>
              </div>
              <p className="text-xs text-[#C2C9DC] mt-4">
                EMGS {EMGS_FEES_OFFICIAL.academicYear} processing guide &amp; 6% private-university SST note included.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Study Levels strip */}
      <section className="dh-container py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#B08A35]">Academic Pathways</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#222E68] mt-1">Study Levels in Malaysia</h2>
          </div>
          <Link href="/study-levels" className="text-sm font-bold text-[#222E68] hover:text-[#B08A35]">
            View All Pathways &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {STUDY_LEVELS.map((lvl) => (
            <Link
              key={lvl.slug}
              href={`/study-levels/${lvl.slug}`}
              className="bg-white border border-[#DFE3EC] hover:border-[#CCA847] rounded-lg p-5 transition-colors flex flex-col"
            >
              <span className="inline-block w-9 h-1 bg-[#CCA847] mb-3" />
              <h3 className="text-base font-bold text-[#222E68]">{lvl.shortName}</h3>
              <p className="text-xs text-[#5A6275] mt-2 flex-1">{lvl.typicalDuration}</p>
              <span className="text-xs font-bold text-[#222E68] mt-4">Explore &rarr;</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Universities */}
      <section className="bg-white border-y border-[#DFE3EC] py-16">
        <div className="dh-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#B08A35]">Institutions</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#222E68] mt-1">
                Public, Private &amp; Branch Campuses
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link href="/universities/public" className="btn-outline-navy text-xs py-2 px-3">Public (6)</Link>
              <Link href="/universities/private" className="btn-outline-navy text-xs py-2 px-3">Private (6)</Link>
              <Link href="/universities/branch-campuses" className="btn-outline-navy text-xs py-2 px-3">Branch (3)</Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((uni) => (
              <UniversityCard key={uni.slug} university={uni} />
            ))}
          </div>

          <div className="text-center mt-10">
            <Link href="/universities" className="btn-primary">
              Browse All 15 Universities
            </Link>
          </div>
        </div>
      </section>

      {/* Consultancy Work Process (New Window–inspired 4-step journey) */}
      <section className="dh-container py-16">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-[#B08A35]">How It Works</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#222E68] mt-1">Our Admission Process</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WORK_PROCESS.map((item) => (
            <div key={item.step} className="bg-white border border-[#DFE3EC] border-t-4 border-t-[#222E68] rounded-lg p-6">
              <span className="text-3xl font-extrabold text-[#CCA847]">{item.step}</span>
              <h3 className="text-lg font-bold text-[#222E68] mt-2">{item.title}</h3>
              <p className="text-sm text-[#5A6275] mt-2 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Popular Course Disciplines */}
      <section className="bg-[#151D44] text-white py-16 border-y border-[#222E68]">
        <div className="dh-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#CCA847]">Faculties</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">Browse by Discipline</h2>
            </div>
            <Link href="/courses" className="text-sm font-bold text-[#CCA847] hover:underline">
              All Courses &rarr;
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {COURSES.map((c) => (
              <Link
                key={c.slug}
                href={`/courses/${c.slug}`}
                className="bg-[#222E68] border border-white/15 hover:border-[#CCA847] rounded-lg p-5 transition-colors"
              >
                <h3 className="text-base font-bold text-white">{c.name}</h3>
                <p className="text-xs text-[#D4DAE9] mt-2">{c.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose DedaHub */}
      <section className="dh-container py-16">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-[#B08A35]">Why DedaHub</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#222E68] mt-1">Built for Clarity &amp; Trust</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_CHOOSE.map((w) => (
            <div key={w.title} className="bg-white border border-[#DFE3EC] rounded-lg p-6">
              <h3 className="text-base font-bold text-[#222E68]">{w.title}</h3>
              <p className="text-sm text-[#5A6275] mt-2 leading-relaxed">{w.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Student Testimonials */}
      <section className="bg-white border-y border-[#DFE3EC] py-16">
        <div className="dh-container">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#222E68] text-center mb-10">
            Student Perspectives
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <blockquote key={t.name} className="bg-[#F9F9F7] border border-[#DFE3EC] rounded-lg p-6">
                <p className="text-sm text-[#22283A] leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
                <footer className="mt-4 pt-3 border-t border-[#E6E9F0]">
                  <strong className="block text-sm text-[#222E68]">{t.name}</strong>
                  <span className="text-xs text-[#5A6275]">
                    {t.programme} &bull; {t.university}
                  </span>
                </footer>
              </blockquote>
            ))}
          </div>
          <p className="text-[11px] text-center text-[#5A6275] mt-4">
            Illustrative student feedback cards — editable in the WordPress Admin Dashboard (Testimonials CRUD).
          </p>
        </div>
      </section>

      {/* FAQ + Free Counselling Form */}
      <section className="dh-container py-16 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-6">
          <span className="text-xs font-bold uppercase tracking-wider text-[#B08A35]">Questions</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#222E68] mt-1 mb-6">Frequently Asked Questions</h2>
          <FaqAccordion items={FAQS.slice(0, 5)} />
          <div className="mt-5">
            <Link href="/faq" className="text-sm font-bold text-[#222E68] hover:text-[#B08A35]">
              View All FAQs &rarr;
            </Link>
          </div>
        </div>
        <div className="lg:col-span-6">
          <span className="text-xs font-bold uppercase tracking-wider text-[#B08A35]">Free Assessment</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#222E68] mt-1 mb-6">
            Request Your University &amp; Fee Plan
          </h2>
          <AdmissionForm defaultType="counselling" />
        </div>
      </section>
    </div>
  );
}
