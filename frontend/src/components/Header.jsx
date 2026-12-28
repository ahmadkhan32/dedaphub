'use client';
import Link from 'next/link';
import { useState, useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import {
  Menu,
  X,
  ChevronDown,
  ArrowUpRight,
  Mail,
  Phone,
  MessageCircleQuestion,
  UserRoundPlus,
} from 'lucide-react';
import { STUDY_LEVELS } from '@/data/portalData';
import TransparentLogo from './TransparentLogo';

const links = [
  [
    'Universities',
    '/universities',
    [
      ['All universities', '/universities'],
      ['Public universities', '/universities/public'],
      ['Private universities', '/universities/private'],
      ['Branch campuses', '/universities/branch-campuses'],
      ['Countries & territories', '/countries'],
    ],
  ],
  [
    'Programmes',
    '/programmes',
    [
      ['Find a programme', '/programmes'],
      ['Compare study levels', '/study-levels'],
      ...STUDY_LEVELS.map((l) => [l.shortName, '/study-levels/' + l.slug]),
      ['Fields of study', '/courses'],
    ],
  ],
  [
    'Admissions',
    '/admission-requirements',
    [
      ['Check eligibility','/eligibility'],
      ['Consultation','/consultation'],
      ['Track application','/track-application'],
      ['Entry requirements', '/admission-requirements'],
      ['Application process', '/application-process'],
      ['Student registration', '/student-registration'],
      ['Intake dates', '/intakes'],
      ['Visa guidance', '/visa-guidance'],
    ],
  ],
  [
    'Fees & Aid',
    '/fees',
    [
      ['Study cost calculator','/study-cost'],
      ['Compare programmes','/compare'],
      ['Tuition fees', '/fees'],
      ['Scholarships', '/scholarships'],
    ],
  ],
  [
    'Resources',
    '/blog',
    [
      ['Student guidance','/student-guide'],
      ['Study from Pakistan','/study-in-malaysia-from-pakistan'],
      ['Study in Malaysia', '/study-in-malaysia'],
      ['Student guides', '/blog'],
      ['FAQs', '/faq'],
      ['About us', '/about'],
      ['Student enquiry', '/enquiry'],
    ],
  ],
  ['Contact', '/contact'],
];
export default function Header({ settings }) {
  const [open, setOpen] = useState(''),
    [mobile, setMobile] = useState(false);
  const path = usePathname();
  const menuButton = useRef(null);
  function close() {
    setMobile(false);
    setOpen('');
  }
  useEffect(() => {
    close();
  }, [path]);
  useEffect(() => {
    function outside(e) {
      if (!e.target.closest('.site-header')) close();
    }
    const desktop = window.matchMedia('(min-width: 1181px)');
    desktop.addEventListener?.('change', close);
    document.addEventListener('pointerdown', outside);
    return () => {
      desktop.removeEventListener?.('change', close);
      document.removeEventListener('pointerdown', outside);
    };
  }, []);
  return (
    <header
      className="site-header"
      onKeyDown={(e) => {
        if (e.key !== 'Escape') return;
        if (mobile) menuButton.current?.focus();
        else e.target.closest('.nav-item')?.querySelector('button')?.focus();
        close();
      }}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) close();
      }}
    >
      <div className="wrap header-row">
        <div className="service-row">
          <a className="phone-link" href={settings.tel}>
            <Phone size={15} />
            <span>{settings.phone}</span>
          </a>
          <a className="email-link" href={'mailto:' + settings.email}>
            <Mail size={16} />
            {settings.email}
          </a>
          <Link className="enquiry-link" href="/enquiry" onClick={close}>
            <MessageCircleQuestion size={16} />
            <span>Student enquiry</span>
            <span className="short-label">Enquiry</span>
          </Link>
          <Link className="register-link" href="/student-registration" onClick={close}>
            <UserRoundPlus size={16} />
            Student registration
          </Link>
        </div>
        <TransparentLogo settings={settings} onClick={close} />
        <button
          ref={menuButton}
          className="menu-button"
          aria-expanded={mobile}
          aria-label="Navigation menu"
          aria-controls="main-nav"
          onClick={() => {
            setMobile(!mobile);
            setOpen('');
          }}
        >
          {mobile ? <X /> : <Menu />}
        </button>
        <nav aria-label="Main navigation" id="main-nav" className={mobile ? 'nav shown' : 'nav'}>
          <Link href="/" aria-current={path === '/' ? 'page' : undefined} onClick={close}>
            Home
          </Link>
          {links.map(([label, href, items]) => (
            <div className="nav-item" key={label}>
              <Link
                aria-current={
                  path === href
                    ? 'page'
                    : items?.some(([, url]) => path === url || path.startsWith(url + '/'))
                      ? 'location'
                      : undefined
                }
                href={href}
                onClick={close}
              >
                {label}
              </Link>
              {items && (
                <button
                  type="button"
                  aria-label={label + ' menu'}
                  aria-expanded={open === label}
                  onClick={() => setOpen(open === label ? '' : label)}
                >
                  <ChevronDown size={15} />
                </button>
              )}
              {items && open === label && (
                <div className="nav-menu">
                  {items.map(([text, url]) => (
                    <Link key={url} onClick={close} href={url}>
                      {text}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
        <Link className="btn-primary" onClick={close} href="/apply-now">
          Apply Now <ArrowUpRight size={18} />
        </Link>
      </div>
    </header>
  );
}
