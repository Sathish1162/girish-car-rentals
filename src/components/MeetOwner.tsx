import React, { useState } from 'react';
import { User } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';

export const MeetOwner: React.FC = () => {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="owner"
      className="py-20 sm:py-28 bg-[#0B0B0B] border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Owner portrait preserving natural face; slight top-left scale trims screenshot edge controls */}
          <div className="lg:col-span-5">
            <div className="relative aspect-square max-w-md mx-auto lg:mx-0 bg-[#151515] border border-[#C9A44C]/30 overflow-hidden shadow-2xl">
              {!imageError ? (
                <img
                  src={BUSINESS_CONFIG.images.owner}
                  alt={BUSINESS_CONFIG.images.ownerAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover object-top scale-[1.09] origin-top-left"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center gap-3 p-6 text-center bg-[#151515]">
                  <User
                    className="w-16 h-16 text-[#C9A44C]/45"
                    strokeWidth={1.2}
                  />
                  <p className="text-sm text-[#B8B4AA]">
                    Owner photograph unavailable.
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-7 max-w-xl">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#F5F3EE] leading-[1.12] tracking-[0.04em] text-balance">
              {BUSINESS_CONFIG.owner.heading}
            </h2>

            <div className="mt-5 flex items-center gap-4">
              <div className="h-[2px] w-14 bg-[#C9A44C]" aria-hidden="true" />
              <p className="font-display text-2xl sm:text-3xl font-semibold text-[#C9A44C] tracking-[0.06em]">
                {BUSINESS_CONFIG.owner.name}
              </p>
            </div>

            <blockquote className="mt-8 text-lg sm:text-xl leading-[1.7] text-[#E3E0D8]">
              &ldquo;{BUSINESS_CONFIG.owner.bio}&rdquo;
            </blockquote>

            <div className="mt-10 pt-6 border-t border-white/10 flex flex-wrap items-center gap-x-6 gap-y-2 text-[15px] text-[#B8B4AA]">
              <span>Owner &amp; Operator</span>
              <span aria-hidden="true" className="text-[#C9A44C]">
                ·
              </span>
              <span>{BUSINESS_CONFIG.brandName}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
