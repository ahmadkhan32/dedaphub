'use client';

import { useState } from 'react';

export default function FaqAccordion({ items }) {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div key={item.q} className="bg-white border border-[#DFE3EC] rounded-lg overflow-hidden">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIdx(isOpen ? -1 : idx)}
              className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 font-bold text-[#222E68] hover:bg-[#F9F9F7]"
            >
              <span>{item.q}</span>
              <span className="text-[#B08A35] text-xl leading-none shrink-0">{isOpen ? '−' : '+'}</span>
            </button>
            {isOpen && (
              <div className="px-5 pb-5 text-sm text-[#22283A] border-t border-[#EEF0F4] pt-3 leading-relaxed">
                {item.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
