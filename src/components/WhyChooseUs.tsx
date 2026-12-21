import React from 'react';
import {
  Handshake,
  MessageSquareText,
  PhoneCall,
  UserCheck,
} from 'lucide-react';
import { BUSINESS_CONFIG, WhyChooseUsItem } from '../config/business';

function renderServiceIcon(iconName: WhyChooseUsItem['iconName']) {
  const props = { className: 'w-5 h-5 text-[#C9A44C]', strokeWidth: 1.75 };
  switch (iconName) {
    case 'user-check':
      return <UserCheck {...props} />;
    case 'message-square-text':
      return <MessageSquareText {...props} />;
    case 'handshake':
      return <Handshake {...props} />;
    case 'phone-call':
      return <PhoneCall {...props} />;
  }
}

export const WhyChooseUs: React.FC = () => {
  return (
    <section
      id="services"
      className="py-20 sm:py-28 bg-[#151515] border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12 sm:mb-16">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-[0.03em] text-[#F5F3EE] leading-[1.12] text-balance">
            Why Choose Us
          </h2>
          <p className="mt-4 text-base sm:text-[17px] leading-relaxed text-[#B8B4AA]">
            A straightforward, owner-managed experience built around direct communication and personal attention.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {BUSINESS_CONFIG.whyChooseUs.map((item, index) => (
            <article
              key={item.id}
              className="bg-[#0B0B0B] border border-white/10 hover:border-[#C9A44C]/50 transition-colors p-7 sm:p-9 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div className="w-12 h-12 flex items-center justify-center bg-[#151515] border border-[#C9A44C]/40 rounded-sm">
                    {renderServiceIcon(item.iconName)}
                  </div>
                  <span className="font-display text-2xl font-medium text-[#C9A44C]/80 tabular-nums">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="font-display text-xl sm:text-[1.45rem] font-semibold tracking-[0.025em] text-[#F5F3EE]">
                  {item.title}
                </h3>
                <p className="mt-3 text-base leading-[1.7] text-[#B8B4AA]">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
