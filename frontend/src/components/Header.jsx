'use client';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { Menu, X, ChevronDown, ArrowUpRight } from 'lucide-react';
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
      ['Tuition fees', '/fees'],
      ['Scholarships', '/scholarships'],
    ],
  ],
  [
    'Resources',
    '/blog',
    [
      ['Study in Malaysia', '/study-in-malaysia'],
      ['Student guides', '/blog'],
      ['FAQs', '/faq'],
      ['About DedaHub', '/about'],
      ['Student enquiry', '/enquiry'],
    ],
  ],
  ['Contact', '/contact'],
];
export default function Header({ settings }) {
  const [open, setOpen] = useState(''),
    [mobile, setMobile] = useState(false);
  const path = usePathname();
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
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, []);
  return (
    <header
      className="site-header"
      onKeyDown={(e) => {
        if (e.key === 'Escape') close();
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) close();
      }}
    >
      <div className="wrap header-row">
        <TransparentLogo settings={settings} />
        <nav aria-label="Main navigation" id="main-nav" className={mobile ? 'nav shown' : 'nav'}>
          <Link href="/" aria-current={path === '/' ? 'page' : undefined} onClick={close}>
            Home
          </Link>
          {links.map(([label, href, items]) => (
            <div className="nav-item" key={label}>
              <Link aria-current={path.startsWith(href) ? 'page' : undefined} href={href} onClick={close}>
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
        <button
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
      </div>
    </header>
  );
}
