import Link from 'next/link';
import { ArrowRight, Search, GraduationCap, Landmark, BookOpen, ChevronDown } from 'lucide-react';
import { portal } from '@/lib/wordpress';
import { STUDY_LEVELS } from '@/data/portalData';
import HeroVideoSlider from '@/components/HeroVideoSlider';
import UniversityCard from '@/components/UniversityCard';
import AdmissionForm from '@/components/AdmissionForm';

export default async function Home() {
  const { universities, slides, settings } = await portal();
  const selected = ['taylors-university', 'universiti-malaya', 'university-of-nottingham-malaysia'];
  const featured = [
    ...new Set([
      ...selected.map((s) => universities.find((u) => u.slug === s)).filter(Boolean),
      ...universities,
    ]),
  ].slice(0, 3);
  return (
    <>
      {slides.length ? (
        <HeroVideoSlider slides={slides} />
      ) : (
        <div className="banner">
          <div className="wrap">
            <h1>Study in Malaysia</h1>
          </div>
        </div>
      )}
      <div className="wrap">
        <form action="/programmes" className="finder">
          <label>
            <BookOpen />
            <span>
              Subject or university
              <input type="search" name="q" placeholder="What would you like to study?" />
            </span>
          </label>
          <label>
            <GraduationCap />
            <span>
              Study level
              <select name="level">
                <option value="">All study levels</option>
                {STUDY_LEVELS.map((l) => (
                  <option key={l.slug} value={l.slug}>
                    {l.shortName}
                  </option>
                ))}
              </select>
            </span>
            <ChevronDown />
          </label>
          <label>
            <Landmark />
            <span>
              University type
              <select name="type">
                <option value="">All universities</option>
                <option value="public">Public</option>
                <option value="private">Private</option>
                <option value="branch_campus">Branch campus</option>
              </select>
            </span>
            <ChevronDown />
          </label>
          <button className="btn-primary">
            <Search size={19} />
            Search
          </button>
        </form>
      </div>
      <section className="wrap block-space">
        <div className="section-title">
          <div>
            <div className="eyebrow">University directory</div>
            <h2>Featured universities</h2>
          </div>
          <Link className="text-link" href="/universities">
            View all universities <ArrowRight size={18} />
          </Link>
        </div>
        <div className="cards">
          {featured.map((u) => (
            <UniversityCard key={u.slug} university={u} />
          ))}
        </div>
      </section>
      <section className="pathways">
        <div className="wrap block-space">
          <div className="eyebrow">Academic pathways</div>
          <h2>Choose your study level</h2>
          <div className="levels">
            {STUDY_LEVELS.map((l) => (
              <Link key={l.slug} href={'/study-levels/' + l.slug}>
                {l.shortName}
                <ArrowRight size={18} />
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="wrap form-layout block-space">
        <div>
          <div className="eyebrow">Student enquiry</div>
          <h2>Need help choosing?</h2>
          <p>
            Share your qualifications, interests and preferred intake. Our team can help you build a
            shortlist.
          </p>
          <a className="text-link" href={settings.whatsapp}>
            Chat on WhatsApp <ArrowRight size={17} />
          </a>
        </div>
        <AdmissionForm />
      </section>
    </>
  );
}
