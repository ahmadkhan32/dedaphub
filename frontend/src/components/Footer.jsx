import Link from 'next/link';
import TransparentLogo from './TransparentLogo';
const groups = {
  Explore: [
    ['Universities', '/universities'],
    ['Programmes', '/programmes'],
    ['Fields of study', '/courses'],
    ['Study levels', '/study-levels'],
    ['Study in Malaysia', '/study-in-malaysia'],
  ],
  Admissions: [
    ['How to apply', '/application-process'],
    ['Requirements', '/admission-requirements'],
    ['Tuition fees', '/fees'],
    ['Scholarships', '/scholarships'],
    ['Intake dates', '/intakes'],
    ['Visa guidance', '/visa-guidance'],
  ],
  DedaHub: [
    ['About us', '/about'],
    ['Student registration', '/student-registration'],
    ['Enquiry', '/enquiry'],
    ['Contact', '/contact'],
    ['Student guides', '/blog'],
    ['FAQs', '/faq'],
  ],
};
export default function Footer({ settings: s }) {
  return (
    <footer className="bottom">
      <div className="wrap">
        <div className="bottom-grid">
          <div>
            <TransparentLogo settings={s} light />
            <p>University admissions guidance for students studying in Malaysia.</p>
            <a href={s.tel}>{s.phone}</a>
            <a href={'mailto:' + s.email}>{s.email}</a>
            {s.facebook && <a href={s.facebook}>Facebook</a>}
            {s.instagram && <a href={s.instagram}>Instagram</a>}
          </div>
          {Object.entries(groups).map(([group, links]) => (
            <div key={group}>
              <h3>{group}</h3>
              {links.map(([label, href]) => (
                <Link key={href} href={href}>
                  {label}
                </Link>
              ))}
            </div>
          ))}
        </div>
        <div className="legal">
          <span>© {new Date().getFullYear()} DedaHub Education Consultancy</span>
          <Link href="/countries">Countries</Link>
          <Link href="/privacy-policy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/media-credits">Media credits</Link>
        </div>
      </div>
    </footer>
  );
}
