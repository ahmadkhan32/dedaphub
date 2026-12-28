import Link from 'next/link';
import FooterGroup from './FooterGroup';
import { Mail, Phone } from 'lucide-react';
import { WhatsAppIcon } from './SocialIcons';
import TransparentLogo from './TransparentLogo';

const groups = {
  Explore: [
    ['Universities', '/universities'],
    ['Programmes', '/programmes'],
    ['Compare programmes', '/compare'],
    ['Fields of study', '/courses'],
    ['Study levels', '/study-levels'],
    ['Study in Malaysia', '/study-in-malaysia'],
  ],
  Admissions: [
    ['Check eligibility', '/eligibility'],
    ['Requirements', '/admission-requirements'],
    ['How to apply', '/application-process'],
    ['Intake dates', '/intakes'],
    ['Student registration', '/student-registration'],
    ['Track application', '/track-application'],
  ],
  'Study planning': [
    ['Tuition fees', '/fees'],
    ['Cost calculator', '/study-cost'],
    ['Scholarships', '/scholarships'],
    ['Visa guidance', '/visa-guidance'],
    ['Guide for Pakistan', '/study-in-malaysia-from-pakistan'],
    ['Student articles', '/blog'],
  ],
  Support: [
    ['Student guide', '/student-guide'],
    ['Consultation', '/consultation'],
    ['Enquiry', '/enquiry'],
    ['FAQs', '/faq'],
    ['About us', '/about'],
    ['Contact', '/contact'],
  ],
};

export default function Footer({ settings: s }) {
  return (
    <footer className="bottom">
      <div className="wrap">
        <div className="bottom-grid">
          <div className="footer-contact">
            <TransparentLogo settings={s} footer />
            <div className="footer-channels">
              <a href={s.tel}><Phone size={16} aria-hidden="true" />{s.phone}</a>
              <a href={'mailto:' + s.email}><Mail size={16} aria-hidden="true" />{s.email}</a>
              <a href={s.whatsapp} target="_blank" rel="noreferrer">
                <WhatsAppIcon className="size-4" />Chat on WhatsApp
              </a>
              {(s.facebook || s.instagram) && (
                <div className="flex gap-4">
                  {s.facebook && <a href={s.facebook}>Facebook</a>}
                  {s.instagram && <a href={s.instagram}>Instagram</a>}
                </div>
              )}
            </div>
          </div>
          {Object.entries(groups).map(([group, links]) => (
            <FooterGroup key={group} title={group}>
              {links.map(([label, href]) => <Link key={href} prefetch={false} href={href}>{label}</Link>)}
            </FooterGroup>
          ))}
        </div>
        <div className="legal">
          <span>© {new Date().getFullYear()} Dedap Hub Education Consultancy</span>
          <Link prefetch={false} href="/countries">Countries</Link>
          <Link prefetch={false} href="/privacy-policy">Privacy</Link>
          <Link prefetch={false} href="/terms">Terms</Link>
          <Link prefetch={false} href="/media-credits">Media credits</Link>
        </div>
      </div>
    </footer>
  );
}
