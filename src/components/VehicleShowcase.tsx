import React, { useState } from 'react';
import { ArrowRight, CarFront, Eye, ShieldCheck } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';

interface VehicleShowcaseProps {
  onEnquireAboutCar: () => void;
}

export const VehicleShowcase: React.FC<VehicleShowcaseProps> = ({
  onEnquireAboutCar,
}) => {
  const [privacyEnabled, setPrivacyEnabled] = useState(true);
  const [imageError, setImageError] = useState(false);

  const { plateMask, vehicle, images } = BUSINESS_CONFIG;

  return (
    <section
      id="our-car"
      className="py-20 sm:py-28 bg-[#0B0B0B] border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-[0.03em] text-[#F5F3EE] leading-[1.12] text-balance">
              {vehicle.heading}
            </h2>
            <p className="mt-4 text-base sm:text-[17px] leading-relaxed text-[#B8B4AA]">
              {vehicle.subtext}
            </p>
          </div>

          <div
            role="group"
            aria-label="Vehicle photo privacy options"
            className="inline-flex items-center p-1 bg-[#151515] border border-white/12 rounded-sm self-start md:self-auto"
          >
            <button
              type="button"
              onClick={() => setPrivacyEnabled(true)}
              aria-pressed={privacyEnabled}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-sm transition-colors whitespace-nowrap min-h-[38px] cursor-pointer ${
                privacyEnabled
                  ? 'bg-[#C9A44C] text-[#0B0B0B]'
                  : 'text-[#B8B4AA] hover:text-[#F5F3EE]'
              }`}
            >
              <ShieldCheck className="w-4 h-4 shrink-0" strokeWidth={2} />
              <span>Privacy Protected</span>
            </button>
            <button
              type="button"
              onClick={() => setPrivacyEnabled(false)}
              aria-pressed={!privacyEnabled}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-sm transition-colors whitespace-nowrap min-h-[38px] cursor-pointer ${
                !privacyEnabled
                  ? 'bg-[#2A2A2A] text-[#F5F3EE]'
                  : 'text-[#B8B4AA] hover:text-[#F5F3EE]'
              }`}
            >
              <Eye className="w-4 h-4 shrink-0" strokeWidth={2} />
              <span>Full Preview</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Exact 615x806 ratio keeps plate privacy mask perfectly aligned across viewports */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-start">
            <div className="relative w-full max-w-[460px] aspect-[615/806] bg-[#151515] border border-[#C9A44C]/30 overflow-hidden shadow-2xl">
              {!imageError ? (
                <>
                  <img
                    src={images.car}
                    alt={images.carAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="w-full h-full object-cover object-center"
                  />
                  {privacyEnabled && (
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
                  )}
                </>
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center gap-3 p-6 text-center bg-[#151515]">
                  <CarFront
                    className="w-16 h-16 text-[#C9A44C]/45"
                    strokeWidth={1.2}
                  />
                  <p className="text-sm text-[#B8B4AA]">
                    Vehicle photograph unavailable.
                  </p>
                </div>
              )}
            </div>
            <p className="mt-3 text-xs sm:text-sm text-[#A8A49B] max-w-[460px]">
              {privacyEnabled
                ? 'Registration number is concealed for privacy. Switch to Full Preview to view the unmasked image.'
                : 'Showing unmasked photograph frame. Switch back to Privacy Protected to conceal the registration plate.'}
            </p>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between bg-[#151515] border border-white/10 p-6 sm:p-9 lg:p-11">
            <div>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-[0.03em] text-[#F5F3EE]">
                Vehicle Specifications
              </h3>
              <p className="mt-2.5 text-sm sm:text-base text-[#B8B4AA]">
                Official details will be added after confirmation from{' '}
                {BUSINESS_CONFIG.ownerName}.
              </p>

              <dl className="mt-8 divide-y divide-white/10 border-t border-b border-white/10">
                {vehicle.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4"
                  >
                    <dt className="text-[15px] text-[#B8B4AA]">{spec.label}</dt>
                    <dd className="text-[15px] font-medium text-[#F5F3EE]">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-9 pt-2">
              <button
                type="button"
                onClick={onEnquireAboutCar}
                className="w-full inline-flex items-center justify-center gap-2.5 px-7 py-4 text-sm sm:text-[15px] font-semibold tracking-[0.03em] text-[#0B0B0B] bg-[#C9A44C] hover:bg-[#D8B660] transition-colors rounded-sm min-h-[52px] cursor-pointer"
              >
                <span>Enquire About This Car</span>
                <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={2.2} />
              </button>
              <p className="mt-3 text-xs sm:text-sm text-[#A8A49B] text-center">
                Enquiries redirect to WhatsApp and do not confirm a booking automatically.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
