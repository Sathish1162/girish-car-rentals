import React from 'react';
import { BUSINESS_CONFIG, NAV_LINKS } from '../config/business';

export const Footer: React.FC = () => {
  const handleNavClick = (href: string) => {
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="bg-[#0B0B0B] border-t border-white/10 py-14 sm:py-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-10 border-b border-white/10">
          <div>
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('#home');
              }}
              className="font-display text-2xl font-semibold tracking-[0.05em] text-[#F5F3EE] hover:text-[#C9A44C] transition-colors"
            >
              {BUSINESS_CONFIG.brandName}
            </a>
            <p className="mt-2 text-[15px] text-[#B8B4AA]">
              {BUSINESS_CONFIG.tagline}
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-7 gap-y-3 text-[15px] text-[#B8B4AA]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="hover:text-[#F5F3EE] transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm text-[#A8A49B]">
          <p>
            &copy; {new Date().getFullYear()} {BUSINESS_CONFIG.brandName}. All rights reserved.
          </p>
          <p>
            Enquiries submitted on this website are subject to owner confirmation.
          </p>
        </div>
      </div>
    </footer>
  );
};
