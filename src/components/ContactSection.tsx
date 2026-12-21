import React from 'react';
import { MapPin, MessageCircle, Phone, User } from 'lucide-react';
import {
  BUSINESS_CONFIG,
  isLocationConfigured,
  isPhoneConfigured,
  isWhatsappConfigured,
} from '../config/business';
import { buildWhatsappUrl } from '../utils/whatsapp';

interface ContactSectionProps {
  onEnquireFallback: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  onEnquireFallback,
}) => {
  const hasPhone = isPhoneConfigured();
  const hasWhatsapp = isWhatsappConfigured();
  const hasLocation = isLocationConfigured();
  const whatsappUrl = buildWhatsappUrl();

  const telHref = hasPhone
    ? `tel:${BUSINESS_CONFIG.phoneNumber.replace(/[^\d+]/g, '')}`
    : null;

  return (
    <section
      id="contact"
      className="py-20 sm:py-28 bg-[#151515] border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-[0.03em] text-[#F5F3EE] leading-[1.15] text-balance">
              Contact {BUSINESS_CONFIG.ownerName}
            </h2>
            <div className="mt-6 h-[2px] w-16 bg-[#C9A44C]" aria-hidden="true" />
            <p className="mt-6 text-base sm:text-[17px] leading-[1.7] text-[#B8B4AA] max-w-md">
              Reach out directly to discuss pickup arrangements, travel dates, and rental charges with {BUSINESS_CONFIG.brandName}.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {hasWhatsapp && whatsappUrl ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-4 text-sm sm:text-[15px] font-semibold text-[#0B0B0B] bg-[#C9A44C] hover:bg-[#D8B660] transition-colors rounded-sm min-h-[52px] whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={2.2} />
                  <span>Enquire on WhatsApp</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onEnquireFallback}
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-4 text-sm sm:text-[15px] font-semibold text-[#0B0B0B] bg-[#C9A44C] hover:bg-[#D8B660] transition-colors rounded-sm min-h-[52px] whitespace-nowrap cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={2.2} />
                  <span>Enquire on WhatsApp</span>
                </button>
              )}

              {hasPhone && telHref && (
                <a
                  href={telHref}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-4 text-sm sm:text-[15px] font-semibold text-[#F5F3EE] border border-white/25 hover:border-[#C9A44C] hover:text-[#C9A44C] transition-colors rounded-sm min-h-[52px] whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 shrink-0" strokeWidth={1.75} />
                  <span>Call Now</span>
                </a>
              )}
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#0B0B0B] border border-white/10 p-6 sm:p-9 lg:p-10">
            <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-[0.04em] text-[#F5F3EE]">
              {BUSINESS_CONFIG.brandName}
            </h3>

            <dl className="mt-8 divide-y divide-white/10 border-t border-b border-white/10">
              <div className="py-5 flex items-start gap-4">
                <User
                  className="w-5 h-5 text-[#C9A44C] shrink-0 mt-0.5"
                  strokeWidth={1.75}
                />
                <div className="flex-1 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                  <dt className="text-[15px] text-[#B8B4AA]">Owner</dt>
                  <dd className="text-[15px] font-medium text-[#F5F3EE]">
                    {BUSINESS_CONFIG.ownerName}
                  </dd>
                </div>
              </div>

              <div className="py-5 flex items-start gap-4">
                <Phone
                  className="w-5 h-5 text-[#C9A44C] shrink-0 mt-0.5"
                  strokeWidth={1.75}
                />
                <div className="flex-1 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                  <dt className="text-[15px] text-[#B8B4AA]">Phone number</dt>
                  <dd className="text-[15px] font-medium text-[#F5F3EE] tabular-nums">
                    {hasPhone && telHref ? (
                      <a
                        href={telHref}
                        className="hover:text-[#C9A44C] transition-colors"
                      >
                        {BUSINESS_CONFIG.phoneNumber}
                      </a>
                    ) : (
                      <span className="text-[#B8B4AA] font-normal">
                        To be configured in business settings
                      </span>
                    )}
                  </dd>
                </div>
              </div>

              <div className="py-5 flex items-start gap-4">
                <MessageCircle
                  className="w-5 h-5 text-[#C9A44C] shrink-0 mt-0.5"
                  strokeWidth={1.75}
                />
                <div className="flex-1 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                  <dt className="text-[15px] text-[#B8B4AA]">WhatsApp number</dt>
                  <dd className="text-[15px] font-medium text-[#F5F3EE] tabular-nums">
                    {hasWhatsapp && whatsappUrl ? (
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#C9A44C] transition-colors"
                      >
                        {BUSINESS_CONFIG.phoneNumber}
                      </a>
                    ) : (
                      <span className="text-[#B8B4AA] font-normal">
                        To be configured in business settings
                      </span>
                    )}
                  </dd>
                </div>
              </div>

              <div className="py-5 flex items-start gap-4">
                <MapPin
                  className="w-5 h-5 text-[#C9A44C] shrink-0 mt-0.5"
                  strokeWidth={1.75}
                />
                <div className="flex-1 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                  <dt className="text-[15px] text-[#B8B4AA]">Business location</dt>
                  <dd className="text-[15px] font-medium text-[#F5F3EE] sm:text-right">
                    {hasLocation ? (
                      BUSINESS_CONFIG.businessLocation
                    ) : (
                      <span className="text-[#B8B4AA] font-normal">
                        To be configured in business settings
                      </span>
                    )}
                  </dd>
                </div>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
};
