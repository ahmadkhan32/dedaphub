'use client';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { WhatsAppIcon } from './SocialIcons';

export default function WhatsAppButton({ settings }) {
  const path = usePathname();
  const [covered, setCovered] = useState(true);
  useEffect(() => {
    // A permanent link in the footer and the draft action in the form take over
    // when the floating button would cover either of those areas.
    const footer = document.querySelector('.bottom');
    if (!window.IntersectionObserver) {
      setCovered(false);
      return;
    }
    const visible = new Set();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      setCovered(visible.size > 0);
    });
    if (footer) observer.observe(footer);
    const screen = matchMedia('(max-width: 1180px)');
    function watchFields() {
      // Wider screens have enough side margin for a 46px button.
      for (const el of document.querySelectorAll('.student-form, .finder, .tool-form')) {
        if (screen.matches) observer.observe(el);
        else {
          visible.delete(el);
          observer.unobserve(el);
        }
      }
      setCovered(visible.size > 0);
    }
    watchFields();
    screen.addEventListener?.('change', watchFields);
    return () => {
      screen.removeEventListener?.('change', watchFields);
      observer.disconnect();
    };
  }, [path]);
  return (
    <a
      href={settings.whatsapp}
      aria-label="Chat on WhatsApp"
      title="Chat on WhatsApp"
      className={covered ? 'chat chat-hidden' : 'chat'}
      target="_blank"
      rel="noreferrer"
    >
      <WhatsAppIcon className="size-6" />
    </a>
  );
}
