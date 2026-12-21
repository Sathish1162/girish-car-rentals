import React from 'react';
import { BUSINESS_CONFIG } from '../config/business';

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="py-20 sm:py-28 bg-[#151515] border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-[0.03em] text-[#F5F3EE] leading-[1.15] text-balance">
              {BUSINESS_CONFIG.about.heading}
            </h2>
            <div className="mt-6 h-[2px] w-16 bg-[#C9A44C]" aria-hidden="true" />
          </div>

          <div className="lg:col-span-7 space-y-6">
            <p className="text-xl sm:text-2xl font-medium leading-snug text-[#F5F3EE]">
              {BUSINESS_CONFIG.about.lead}
            </p>
            <div className="space-y-4 text-base sm:text-[17px] leading-[1.75] text-[#B8B4AA] max-w-[65ch]">
              {BUSINESS_CONFIG.about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="pt-6 border-t border-white/10 flex flex-wrap items-center gap-x-6 gap-y-2 text-[15px] text-[#C9A44C]">
              <span>Single-Car Service</span>
              <span aria-hidden="true" className="text-white/30">
                ·
              </span>
              <span>Owner-Managed by {BUSINESS_CONFIG.ownerName}</span>
              <span aria-hidden="true" className="text-white/30">
                ·
              </span>
              <span>Direct Enquiries</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
