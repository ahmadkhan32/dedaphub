'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { SITE_CONFIG } from '@/data/portalData';
import { FacebookIcon, InstagramIcon, GitHubIcon, WhatsAppIcon, PhoneIcon, MailIcon } from './SocialIcons';

const NAV_GROUPS = [
  { label: 'Home', href: '/' },
  {
    label: 'Universities',
    href: '/universities',
    items: [
      { label: 'All Universities', href: '/universities' },
      { label: 'Public Universities (IPTA)', href: '/universities/public' },
      { label: 'Private Universities (IPTS)', href: '/universities/private' },
      { label: 'International Branch Campuses', href: '/universities/branch-campuses' }
    ]
  },
  {
    label: 'Study Levels',
    href: '/study-levels',
    items: [
      { label: 'All Study Levels', href: '/study-levels' },
      { label: 'Foundation / Pre-University', href: '/study-levels/foundation' },
      { label: 'Diploma Programmes', href: '/study-levels/diploma' },
      { label: "Bachelor's Degrees (BS)", href: '/study-levels/bachelor' },
      { label: "Master's Programmes", href: '/study-levels/masters' },
      { label: 'PhD / Doctoral', href: '/study-levels/phd' }
    ]
  },
  {
    label: 'Admissions',
    href: '/admission-requirements',
    items: [
      { label: 'Entry Requirements', href: '/admission-requirements' },
      { label: 'Application Process', href: '/application-process' },
      { label: 'Intake Dates', href: '/intakes' },
      { label: 'Courses by Discipline', href: '/courses' },
      { label: 'EMGS Visa & MDAC Guide', href: '/visa-guidance' }
    ]
  },
  {
    label: 'Fees & Aid',
    href: '/fees',
    items: [
      { label: 'Tuition Fee Comparison', href: '/fees' },
      { label: 'Scholarships & Waivers', href: '/scholarships' }
    ]
  },
  {
    label: 'Resources',
    href: '/study-in-malaysia',
    items: [
      { label: 'Study in Malaysia Guide', href: '/study-in-malaysia' },
      { label: 'Articles & Guides (Blog)', href: '/blog' },
      { label: 'FAQs', href: '/faq' },
      { label: 'About DedaHub', href: '/about' },
      { label: 'Contact Us', href: '/contact' }
    ]
  }
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const navRef = useRef(null);

  useEffect(() => {
    const onDocClick = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-[#DFE3EC]" ref={navRef}>
      {/* Solid dark navy contact utility bar (inspired by New Window Consultancy top bar) */}
      <div className="bg-[#151D44] text-white text-xs">
        <div className="dh-container flex flex-wrap items-center justify-between gap-2 py-2">
          <div className="flex flex-wrap items-center gap-4">
            <a href={SITE_CONFIG.contactPhoneHref} className="inline-flex items-center gap-1.5 hover:text-[#CCA847] transition-colors font-semibold">
              <PhoneIcon className="w-3.5 h-3.5 text-[#CCA847]" />
              <span>{SITE_CONFIG.contactPhoneDisplay}</span>
            </a>
            <a href={`mailto:${SITE_CONFIG.email}`} className="hidden sm:inline-flex items-center gap-1.5 hover:text-[#CCA847] transition-colors">
              <MailIcon className="w-3.5 h-3.5 text-[#CCA847]" />
              <span>{SITE_CONFIG.email}</span>
            </a>
          </div>
          <div className="flex items-center gap-3">
            <a
              href={SITE_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp DedaHub"
              className="hover:text-[#CCA847] transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
            </a>
            {SITE_CONFIG.facebookUrl ? (
              <a
                href={SITE_CONFIG.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="DedaHub Facebook Page"
                className="hover:text-[#CCA847] transition-colors"
              >
                <FacebookIcon className="w-4 h-4" />
              </a>
            ) : (
              <span
                title="Facebook URL configurable in WordPress Admin Settings / .env"
                className="opacity-70 cursor-default"
                aria-label="Facebook (configure URL in admin settings)"
              >
                <FacebookIcon className="w-4 h-4" />
              </span>
            )}
            {SITE_CONFIG.instagramUrl ? (
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="DedaHub Instagram"
                className="hover:text-[#CCA847] transition-colors"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
            ) : (
              <span
                title="Instagram URL configurable in WordPress Admin Settings / .env"
                className="opacity-70 cursor-default"
                aria-label="Instagram (configure URL in admin settings)"
              >
                <InstagramIcon className="w-4 h-4" />
              </span>
            )}
            <a
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="DedaHub GitHub Repository"
              className="hover:text-[#CCA847] transition-colors"
            >
              <GitHubIcon className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation bar */}
      <div className="dh-container flex items-center justify-between min-h-[76px] gap-4">
        <Link href="/" className="flex items-center gap-2 shrink-0" aria-label="DedaHub Home">
          <img
            src="/images/dedaphub-logo.jpg"
            alt="DedaHub Education Consultancy Logo"
            className="h-12 sm:h-14 w-auto object-contain"
          />
        </Link>

        {/* Desktop menu */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1">
          {NAV_GROUPS.map((group) =>
            group.items ? (
              <div
                key={group.label}
                className="relative"
                onMouseEnter={() => setOpenDropdown(group.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  type="button"
                  aria-expanded={openDropdown === group.label}
                  aria-haspopup="true"
                  onClick={() => setOpenDropdown(openDropdown === group.label ? null : group.label)}
                  className="px-3 py-2 text-sm font-semibold text-[#222E68] hover:text-[#B08A35] inline-flex items-center gap-1 transition-colors"
                >
                  {group.label}
                  <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 opacity-70" aria-hidden="true">
                    <path
                      fillRule="evenodd"
                      d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.17l3.71-3.94a.75.75 0 1 1 1.08 1.04l-4.25 4.5a.75.75 0 0 1-1.08 0l-4.25-4.5a.75.75 0 0 1 .02-1.06z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>
                {openDropdown === group.label && (
                  <div className="absolute left-0 top-full w-64 bg-white border border-[#DFE3EC] border-t-[3px] border-t-[#CCA847] rounded-b-md shadow-md py-1.5 z-50">
                    {group.items.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setOpenDropdown(null)}
                        className="block px-4 py-2.5 text-sm font-medium text-[#22283A] hover:bg-[#F9F9F7] hover:text-[#222E68] border-b border-[#F2F4F8] last:border-b-0"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={group.label}
                href={group.href}
                className="px-3 py-2 text-sm font-semibold text-[#222E68] hover:text-[#B08A35] transition-colors"
              >
                {group.label}
              </Link>
            )
          )}
        </nav>

        <div className="hidden lg:flex items-center gap-2 shrink-0">
          <Link href="/apply-now" className="btn-gold">
            Apply Now
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          className="lg:hidden inline-flex items-center justify-center p-2 rounded border border-[#DFE3EC] text-[#222E68] hover:bg-[#F9F9F7]"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label="Toggle navigation menu"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6">
              <path d="M6 6l12 12M6 18L18 6" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6">
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile Navigation"
          className="lg:hidden bg-white border-t border-[#DFE3EC] border-b-[3px] border-b-[#CCA847] max-h-[80vh] overflow-y-auto"
        >
          <div className="dh-container py-4 space-y-3">
            {NAV_GROUPS.map((group) => (
              <div key={group.label} className="border-b border-[#EEF0F4] pb-2">
                <Link
                  href={group.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-1.5 font-bold text-[#222E68] text-sm"
                >
                  {group.label}
                </Link>
                {group.items && (
                  <div className="pl-3 mt-1 space-y-1 border-l-2 border-[#CCA847]">
                    {group.items.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="block py-1 text-sm text-[#5A6275] hover:text-[#222E68]"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="pt-2 flex flex-col gap-2">
              <Link href="/apply-now" onClick={() => setMobileOpen(false)} className="btn-gold w-full">
                Apply Now / Free Counselling
              </Link>
              <a href={SITE_CONFIG.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-primary w-full">
                WhatsApp {SITE_CONFIG.contactPhoneDisplay}
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
