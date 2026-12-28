'use client';
import { useEffect, useId, useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function FooterGroup({ title, children }) {
  const id = useId();
  const [compact, setCompact] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const screen = matchMedia('(max-width: 740px)');
    const update = () => setCompact(screen.matches);
    update();
    screen.addEventListener?.('change', update);
    return () => screen.removeEventListener?.('change', update);
  }, []);
  return (
    <nav aria-label={title + ' links'}>
      <h3>
        {compact ? (
          <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
            {title}<ChevronDown size={17} aria-hidden="true" />
          </button>
        ) : title}
      </h3>
      <div id={id} hidden={compact && !open}>{children}</div>
    </nav>
  );
}
