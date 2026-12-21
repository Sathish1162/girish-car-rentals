import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BUSINESS_CONFIG, NAV_LINKS } from '../config/business';

interface NavbarProps {
  onEnquireClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onEnquireClick }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    if (mobileOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleEnquireAction = () => {
    setMobileOpen(false);
    onEnquireClick();
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 border-b ${
        scrolled || mobileOpen
          ? 'bg-[#0B0B0B]/95 backdrop-blur-md border-white/12'
          : 'bg-[#0B0B0B]/80 backdrop-blur-sm border-white/8'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 md:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Sculpted single-line brand wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#home');
          }}
          className="font-display text-lg sm:text-xl lg:text-[1.4rem] font-semibold tracking-[0.06em] text-[#F5F3EE] hover:text-[#C9A44C] transition-colors whitespace-nowrap shrink-0"
        >
          {BUSINESS_CONFIG.brandName}
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-8 text-[15px] font-medium tracking-[0.01em] text-[#B8B4AA]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.href);
              }}
              className="relative py-1 hover:text-[#F5F3EE] transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1px] after:bg-[#C9A44C] hover:after:w-full after:transition-all after:duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary action + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleEnquireAction}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold tracking-wide text-[#0B0B0B] bg-[#C9A44C] hover:bg-[#D8B660] transition-colors rounded-sm whitespace-nowrap shrink-0 cursor-pointer"
          >
            Enquire Now
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#F5F3EE] hover:text-[#C9A44C] transition-colors cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-6 h-6" strokeWidth={1.75} />
            ) : (
              <Menu className="w-6 h-6" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="lg:hidden bg-[#0B0B0B] border-t border-white/10 px-5 sm:px-8 py-6"
        >
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col divide-y divide-white/10"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="py-4 text-lg font-medium text-[#F5F3EE] hover:text-[#C9A44C] transition-colors min-h-[44px] flex items-center"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="pt-6">
            <button
              type="button"
              onClick={handleEnquireAction}
              className="w-full py-3.5 px-6 text-base font-semibold text-[#0B0B0B] bg-[#C9A44C] hover:bg-[#D8B660] transition-colors rounded-sm min-h-[48px] cursor-pointer"
            >
              Enquire Now
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
