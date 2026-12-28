import Link from 'next/link';
import { ArrowRight, Search, GraduationCap, Landmark, BookOpen, ChevronDown, Award } from 'lucide-react';
import { pathwayPreview } from '@/lib/catalogue';
import { portal } from '@/lib/wordpress';
import FaqAccordion from '@/components/FaqAccordion';
import TuitionFinder from '@/components/TuitionFinder';
import Pathways from '@/components/Pathways';
import { steps } from '@/data/steps';
import { STUDY_LEVELS, COURSES, FAQS } from '@/data/portalData';
import HeroVideoSlider from '@/components/HeroVideoSlider';
import UniversityCard from '@/components/UniversityCard';
import AdmissionForm from '@/components/AdmissionForm';

export default async function Home() {
  const { universities, programmes, slides, settings, fees, scholarships } = await portal();
  const selected = ['taylors-university', 'universiti-malaya', 'university-of-nottingham-malaysia'];
  const featured = [
    ...new Set([
      ...selected.map((s) => universities.find((u) => (u.starterSlug || u.slug) === s)).filter(Boolean),
      ...universities,
    ]),
  ].slice(0, 3);
  const levels = STUDY_LEVELS.map((l) => ({
    href: '/study-levels/' + l.slug,
    name: l.shortName,
    slug: l.slug,
    ...pathwayPreview(programmes.filter((p) => p.level === l.slug)),
  }));
  const subjects = COURSES.map((c) => ({
    href: '/courses/' + c.slug,
    name: c.name,
    slug: c.slug,
    summary: c.summary,
    ...pathwayPreview(programmes.filter((p) => p.course === c.slug)),
  })).filter((c) => c.count);
  const overview = [
    [Landmark, universities.length, 'Universities', '/universities'],
    [BookOpen, programmes.length, 'Programmes', '/programmes'],
    [GraduationCap, levels.filter((l) => l.count).length, 'Study levels', '/study-levels'],
    [Award, scholarships.length, 'Scholarships', '/scholarships'],
  ].filter(([, count]) => count);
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
        {!!overview.length && (
          <nav className="directory-overview" aria-label="Explore the directory">
            {overview.map(([Icon, count, title, url]) => (
              <Link key={url} href={url}>
                <Icon aria-hidden="true" size={32} strokeWidth={1.6} />
                <span>
                  <strong>{count}</strong> {title}
                </span>
              </Link>
            ))}
          </nav>
        )}
      </div>
      {featured.length > 0 && (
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
              <UniversityCard key={u.slug} university={u} featured />
            ))}
          </div>
          <div className="university-types">
            {[
              ['public', 'Public universities', 'public'],
              ['private', 'Private universities', 'private'],
              ['branch_campus', 'Branch campuses', 'branch-campuses'],
            ].map(([key, label, route]) => {
              const count = universities.filter((u) => u.type === key).length;
              return (
                count > 0 && (
                  <Link key={key} href={'/universities/' + route}>
                    <b>{count}</b> {label}
                    <ArrowRight size={16} />
                  </Link>
                )
              );
            })}
          </div>
        </section>
      )}
      <Pathways levels={levels} subjects={subjects} />
      {fees.length > 0 && <TuitionFinder rows={fees} hasAwards={scholarships.length > 0} />}
      <section className="wrap block-space application-guide">
        <div>
          <div className="eyebrow">Application process</div>
          <h2>How to apply</h2>
          <p>
            From your first shortlist to your first day on campus, use these six steps to plan what comes
            next.
          </p>
          <Link className="text-link" href="/application-process">
            Read the full guide <ArrowRight size={18} />
          </Link>
          <img
            src="/posters/library-720.webp"
            srcSet="/posters/library-720.webp 720w, /posters/library-1440.webp 1440w"
            sizes="(max-width: 800px) 90vw, (max-width: 1340px) 38vw, 490px"
            width={720}
            height={405}
            alt="Two students studying together in a university library"
            loading="lazy"
          />
        </div>
        <ol>
          {steps.map(([title, detail, url, action], i) => (
            <li key={url}>
              <details name="admission-step" open={i === 0}>
                <summary>
                  <b aria-hidden="true">0{i + 1}</b>
                  {title}
                  <ChevronDown size={20} />
                </summary>
                <p>{detail}</p>
                <Link className="text-link" href={url}>
                  {action} <ArrowRight size={16} />
                </Link>
              </details>
            </li>
          ))}
        </ol>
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
          <div className="home-questions">
            <FaqAccordion items={FAQS.slice(0, 3)} />
            <Link href="/faq" className="text-link mt-4">
              More answers <ArrowRight size={16} />
            </Link>
          </div>
        </div>
        <AdmissionForm />
      </section>
    </>
  );
}
