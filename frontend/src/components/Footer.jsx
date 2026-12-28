import Link from 'next/link';
import { Mail, Phone, MessageCircle } from 'lucide-react';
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
    ['Eligibility','/eligibility'],
    ['Track application','/track-application'],
    ['How to apply', '/application-process'],
    ['Requirements', '/admission-requirements'],
    ['Study cost calculator','/study-cost'],
    ['Compare programmes','/compare'],
    ['Tuition fees', '/fees'],
    ['Scholarships', '/scholarships'],
    ['Intake dates', '/intakes'],
    ['Visa guidance', '/visa-guidance'],
  ],
  Resources: [
    ['Student guide','/student-guide'],
    ['Consultation','/consultation'],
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
          <div className="footer-contact">
            <TransparentLogo settings={s} footer />
            <p>Get help choosing a programme and applying to universities in Malaysia.</p>
            <a href={s.tel}>
              <Phone size={16} />
              {s.phone}
            </a>
            <a href={'mailto:' + s.email}>
              <Mail size={16} />
              {s.email}
            </a>
            <a href={s.whatsapp}>
              <MessageCircle size={16} />
              Chat on WhatsApp
            </a>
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
          <span>© {new Date().getFullYear()} Dedap Hub Education Consultancy</span>
          <Link href="/countries">Countries</Link>
          <Link href="/privacy-policy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/media-credits">Media credits</Link>
        </div>
      </div>
    </footer>
  );
}
