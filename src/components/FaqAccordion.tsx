import React, { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';

export const FaqAccordion: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(
    BUSINESS_CONFIG.faqs[0]?.id ?? null
  );

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="py-20 sm:py-28 bg-[#0B0B0B] border-t border-white/10"
    >
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        <div className="mb-12 sm:mb-14">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-[0.03em] text-[#F5F3EE] leading-[1.15] text-balance">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-base sm:text-[17px] leading-relaxed text-[#B8B4AA]">
            Clear answers about how enquiries and communication work at{' '}
            {BUSINESS_CONFIG.brandName}.
          </p>
        </div>

        <div className="divide-y divide-white/10 border-t border-b border-white/10">
          {BUSINESS_CONFIG.faqs.map((faq) => {
            const isOpen = openId === faq.id;
            const panelId = `faq-panel-${faq.id}`;
            const buttonId = `faq-button-${faq.id}`;

            return (
              <div key={faq.id}>
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(faq.id)}
                    className="w-full py-6 flex items-center justify-between gap-6 text-left group min-h-[52px] cursor-pointer"
                  >
                    <span
                      className={`text-lg sm:text-xl font-semibold transition-colors ${
                        isOpen
                          ? 'text-[#C9A44C]'
                          : 'text-[#F5F3EE] group-hover:text-[#C9A44C]'
                      }`}
                    >
                      {faq.question}
                    </span>
                    <span className="shrink-0 text-[#C9A44C]" aria-hidden="true">
                      {isOpen ? (
                        <Minus className="w-5 h-5" strokeWidth={2} />
                      ) : (
                        <Plus className="w-5 h-5" strokeWidth={2} />
                      )}
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  data-open={isOpen}
                  className="accordion-content"
                >
                  <div className="accordion-inner">
                    <p className="pb-6 pr-8 text-base leading-[1.75] text-[#B8B4AA]">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
