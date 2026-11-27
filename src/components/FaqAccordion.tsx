import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { FaqItem } from '../types';

interface FaqAccordionProps {
  items: FaqItem[];
}

export const FaqAccordion: React.FC<FaqAccordionProps> = ({ items }) => {
  // Keep first open by default for helpful scanability
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({
    [items[0]?.id || '']: true,
  });

  const toggle = (id: string) => {
    setOpenIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div className="space-y-3" role="region" aria-label="Frequently Asked Questions">
      {items.map((item, index) => {
        const isOpen = !!openIds[item.id];
        const buttonId = `faq-btn-${item.id}`;
        const panelId = `faq-panel-${item.id}`;

        return (
          <div
            key={item.id}
            className="bg-white border border-[#E5E1DA] rounded-[3px] overflow-hidden transition-colors"
          >
            <h3>
              <button
                id={buttonId}
                type="button"
                onClick={() => toggle(item.id)}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="w-full px-5 py-4 text-left flex justify-between items-center gap-4 hover:bg-[#FAF8F5] transition-colors cursor-pointer"
              >
                <span className="font-serif text-base sm:text-lg font-semibold text-[#1F1F1F]">
                  <span className="text-[#7A2E3A] font-sans text-sm font-bold mr-3">
                    0{index + 1}.
                  </span>
                  {item.question}
                </span>
                <span
                  className={`text-[#6B6B6B] shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-[#7A2E3A]' : ''
                  }`}
                  aria-hidden="true"
                >
                  <ChevronDown size={18} />
                </span>
              </button>
            </h3>

            {isOpen && (
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className="px-5 pb-5 pt-1 text-sm text-[#6B6B6B] leading-relaxed border-t border-[#E5E1DA]/50"
              >
                <p>{item.answer}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
