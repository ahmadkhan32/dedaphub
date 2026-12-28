'use client';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { WhatsAppIcon } from './SocialIcons';
export default function WhatsAppButton({ settings }) {
  const path = usePathname();
  const [avoidSearch, setAvoidSearch] = useState(true);
  useEffect(() => {
    if (path !== '/') return;
    const finder = document.querySelector('.finder');
    if (!finder || !window.IntersectionObserver) {
      setAvoidSearch(false);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => setAvoidSearch(entry.isIntersecting), {
      rootMargin: '0px 0px 100px',
    });
    observer.observe(finder);
    return () => observer.disconnect();
  }, [path]);
  return (
    <a
      href={settings.whatsapp}
      aria-label="Chat on WhatsApp"
      title="Chat on WhatsApp"
      className={path === '/' && avoidSearch ? 'chat clear-search' : 'chat'}
      target="_blank"
      rel="noreferrer"
    >
      <WhatsAppIcon className="w-6 h-6" />
    </a>
  );
}
