import Link from 'next/link';
import { SITE_CONFIG } from '@/data/portalData';
import { FacebookIcon, InstagramIcon, GitHubIcon, WhatsAppIcon, PhoneIcon, MailIcon } from './SocialIcons';

export default function Footer() {
  return (
    <footer className="bg-[#151D44] text-[#E4E8F5] border-t-[5px] border-t-[#CCA847] mt-16">
      <div className="dh-container py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <div className="inline-block bg-white rounded-md px-3 py-2 mb-4">
            <img src="/images/dedaphub-logo.jpg" alt="DedaHub Education Consultancy" className="h-12 w-auto object-contain" />
          </div>
          <p className="text-sm text-[#D4DAE9] leading-relaxed">
            Malaysia University Admission &amp; Fee Portal helping students compare Public, Private, and International Branch Campuses from Foundation to PhD with transparent tuition breakdowns.
          </p>
        </div>

        <div>
          <h3 className="text-white font-bold text-base mb-4">Universities &amp; Levels</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/universities" className="text-[#D4DAE9] hover:text-[#CCA847]">All Malaysian Universities</Link></li>
            <li><Link href="/universities/public" className="text-[#D4DAE9] hover:text-[#CCA847]">Public Universities (IPTA)</Link></li>
            <li><Link href="/universities/private" className="text-[#D4DAE9] hover:text-[#CCA847]">Private Universities (IPTS)</Link></li>
            <li><Link href="/universities/branch-campuses" className="text-[#D4DAE9] hover:text-[#CCA847]">Branch Campuses</Link></li>
            <li><Link href="/study-levels/foundation" className="text-[#D4DAE9] hover:text-[#CCA847]">Foundation Programmes</Link></li>
            <li><Link href="/study-levels/diploma" className="text-[#D4DAE9] hover:text-[#CCA847]">Diploma Programmes</Link></li>
            <li><Link href="/study-levels/bachelor" className="text-[#D4DAE9] hover:text-[#CCA847]">Bachelor&apos;s (BS)</Link></li>
            <li><Link href="/study-levels/masters" className="text-[#D4DAE9] hover:text-[#CCA847]">Master&apos;s &amp; PhD</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-bold text-base mb-4">Admissions &amp; Guides</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/fees" className="text-[#D4DAE9] hover:text-[#CCA847]">Tuition Fee Comparison</Link></li>
            <li><Link href="/scholarships" className="text-[#D4DAE9] hover:text-[#CCA847]">Scholarships &amp; Aid</Link></li>
            <li><Link href="/admission-requirements" className="text-[#D4DAE9] hover:text-[#CCA847]">Entry Requirements</Link></li>
            <li><Link href="/application-process" className="text-[#D4DAE9] hover:text-[#CCA847]">Application Process</Link></li>
            <li><Link href="/visa-guidance" className="text-[#D4DAE9] hover:text-[#CCA847]">EMGS Visa &amp; MDAC Guide</Link></li>
            <li><Link href="/intakes" className="text-[#D4DAE9] hover:text-[#CCA847]">Intake Dates</Link></li>
            <li><Link href="/faq" className="text-[#D4DAE9] hover:text-[#CCA847]">FAQs</Link></li>
            <li><Link href="/blog" className="text-[#D4DAE9] hover:text-[#CCA847]">Student Guides &amp; Blog</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-bold text-base mb-4">Contact &amp; Connect</h3>
          <ul className="space-y-3 text-sm">
            <li>
              <a href={SITE_CONFIG.contactPhoneHref} className="inline-flex items-center gap-2 text-white font-semibold hover:text-[#CCA847]">
                <PhoneIcon className="w-4 h-4 text-[#CCA847]" />
                {SITE_CONFIG.contactPhoneDisplay}
              </a>
            </li>
            <li>
              <a href={SITE_CONFIG.whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-[#D4DAE9] hover:text-[#CCA847]">
                <WhatsAppIcon className="w-4 h-4 text-[#CCA847]" />
                WhatsApp Free Counselling
              </a>
            </li>
            <li>
              <a href={`mailto:${SITE_CONFIG.email}`} className="inline-flex items-center gap-2 text-[#D4DAE9] hover:text-[#CCA847]">
                <MailIcon className="w-4 h-4 text-[#CCA847]" />
                {SITE_CONFIG.email}
              </a>
            </li>
          </ul>

          <div className="mt-5 flex items-center gap-3">
            {SITE_CONFIG.facebookUrl ? (
              <a
                href={SITE_CONFIG.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook Page"
                className="w-9 h-9 rounded bg-[#222E68] hover:bg-[#CCA847] hover:text-[#151D44] flex items-center justify-center transition-colors"
              >
                <FacebookIcon className="w-4 h-4" />
              </a>
            ) : (
              <span
                title="Set NEXT_PUBLIC_FACEBOOK_URL or configure in WordPress Admin Settings"
                className="w-9 h-9 rounded bg-[#222E68] opacity-70 flex items-center justify-center"
                aria-label="Facebook icon (configurable in settings)"
              >
                <FacebookIcon className="w-4 h-4" />
              </span>
            )}
            {SITE_CONFIG.instagramUrl ? (
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Profile"
                className="w-9 h-9 rounded bg-[#222E68] hover:bg-[#CCA847] hover:text-[#151D44] flex items-center justify-center transition-colors"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
            ) : (
              <span
                title="Set NEXT_PUBLIC_INSTAGRAM_URL or configure in WordPress Admin Settings"
                className="w-9 h-9 rounded bg-[#222E68] opacity-70 flex items-center justify-center"
                aria-label="Instagram icon (configurable in settings)"
              >
                <InstagramIcon className="w-4 h-4" />
              </span>
            )}
            <a
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="DedaHub GitHub Repository"
              className="w-9 h-9 rounded bg-[#222E68] hover:bg-[#CCA847] hover:text-[#151D44] flex items-center justify-center transition-colors"
            >
              <GitHubIcon className="w-4 h-4" />
            </a>
          </div>
          <p className="text-xs text-[#AEB6CB] mt-3">
            Facebook &amp; Instagram URLs remain editable in WordPress Admin Dashboard Settings.
          </p>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="dh-container py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#C2C9DC]">
          <p>&copy; {new Date().getFullYear()} DedaHub Education Consultancy (www.dedaphub.com). All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/privacy-policy" className="hover:text-[#CCA847]">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-[#CCA847]">Terms</Link>
            <a href={SITE_CONFIG.githubUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#CCA847]">
              GitHub Repo
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
