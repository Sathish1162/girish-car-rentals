import React, { useState } from 'react';
import { ArrowDown, CarFront, MessageCircle, ShieldCheck } from 'lucide-react';
import { BUSINESS_CONFIG, isWhatsappConfigured } from '../config/business';
import { buildWhatsappUrl } from '../utils/whatsapp';

interface HeroSectionProps {
  onEnquireFallback: () => void;
  onExploreCar: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onEnquireFallback,
  onExploreCar,
}) => {
  const [imageError, setImageError] = useState(false);
  const whatsappUrl = buildWhatsappUrl();
  const hasWhatsapp = isWhatsappConfigured() && whatsappUrl !== null;
  const { plateMask } = BUSINESS_CONFIG;

  return (
    <section
      id="home"
      className="relative pt-28 pb-16 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28 bg-[#0B0B0B] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left column: commanding luxury serif headline & CTAs */}
          <div className="lg:col-span-7">
            <h1 className="font-display text-[clamp(2.35rem,5.2vw,4.35rem)] leading-[1.1] font-semibold tracking-[0.04em] text-[#F5F3EE] text-balance">
              {BUSINESS_CONFIG.hero.headline}
            </h1>

            <div className="mt-7 h-[2px] w-20 bg-[#C9A44C]" aria-hidden="true" />

            <p className="mt-7 text-lg sm:text-xl leading-relaxed text-[#D0CCC3] max-w-xl">
              {BUSINESS_CONFIG.hero.description}
            </p>

            <div className="mt-10 flex flex-col sm:flex-row sm:items-center gap-4">
              {hasWhatsapp ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-8 py-4 text-sm sm:text-[15px] font-semibold tracking-[0.04em] text-[#0B0B0B] bg-[#C9A44C] hover:bg-[#D8B660] transition-colors rounded-sm whitespace-nowrap min-h-[52px]"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={2.2} />
                  <span>{BUSINESS_CONFIG.hero.primaryCta}</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onEnquireFallback}
                  className="inline-flex items-center justify-center gap-2.5 px-8 py-4 text-sm sm:text-[15px] font-semibold tracking-[0.04em] text-[#0B0B0B] bg-[#C9A44C] hover:bg-[#D8B660] transition-colors rounded-sm whitespace-nowrap min-h-[52px] cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={2.2} />
                  <span>{BUSINESS_CONFIG.hero.primaryCta}</span>
                </button>
              )}

              <button
                type="button"
                onClick={onExploreCar}
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 text-sm sm:text-[15px] font-semibold tracking-[0.04em] text-[#F5F3EE] border border-white/30 hover:border-[#C9A44C] hover:text-[#C9A44C] bg-transparent transition-colors rounded-sm whitespace-nowrap min-h-[52px] cursor-pointer"
              >
                <span>{BUSINESS_CONFIG.hero.secondaryCta}</span>
                <ArrowDown className="w-4 h-4 shrink-0" strokeWidth={1.75} />
              </button>
            </div>
          </div>

          {/* Right column: crisp uploaded car photo framed cleanly on dark canvas with privacy shield */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[440px] aspect-[615/806] bg-[#151515] border border-[#C9A44C]/30 overflow-hidden shadow-2xl">
              {!imageError ? (
                <>
                  <img
                    src={BUSINESS_CONFIG.images.car}
                    alt={BUSINESS_CONFIG.images.carAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="w-full h-full object-cover object-center"
                  />
                  <div
                    aria-hidden="true"
                    style={{
                      top: `${plateMask.topPercent}%`,
                      left: `${plateMask.leftPercent}%`,
                      width: `${plateMask.widthPercent}%`,
                      height: `${plateMask.heightPercent}%`,
                      transform: `rotate(${plateMask.rotateDeg}deg)`,
                    }}
                    className="absolute bg-[#0B0B0B] border border-[#C9A44C]/80 rounded-[3px] flex items-center justify-center gap-1 shadow-lg pointer-events-none"
                  >
                    <ShieldCheck
                      className="w-3.5 h-3.5 text-[#C9A44C] shrink-0"
                      strokeWidth={2}
                    />
                    <span className="text-[9px] sm:text-[10px] font-semibold tracking-wider text-[#F5F3EE] uppercase">
                      Private
                    </span>
                  </div>
                </>
              ) : (
                <div className="w-full h-full bg-[#151515] flex items-center justify-center">
                  <CarFront
                    className="w-20 h-20 text-[#C9A44C]/40"
                    strokeWidth={1.2}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
