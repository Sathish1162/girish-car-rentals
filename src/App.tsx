/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useRef } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { EnquiryForm } from './components/EnquiryForm';
import { FaqAccordion } from './components/FaqAccordion';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { MeetOwner } from './components/MeetOwner';
import { Navbar } from './components/Navbar';
import { VehicleShowcase } from './components/VehicleShowcase';
import { WhyChooseUs } from './components/WhyChooseUs';

export default function App() {
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  const scrollToEnquiry = () => {
    const section = document.getElementById('enquiry');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.setTimeout(() => {
        nameInputRef.current?.focus({ preventScroll: true });
      }, 450);
    }
  };

  const scrollToCar = () => {
    const section = document.getElementById('our-car');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-[#F5F3EE]">
      <Navbar onEnquireClick={scrollToEnquiry} />

      <main>
        <HeroSection
          onEnquireFallback={scrollToEnquiry}
          onExploreCar={scrollToCar}
        />
        <AboutSection />
        <VehicleShowcase onEnquireAboutCar={scrollToEnquiry} />
        <WhyChooseUs />
        <MeetOwner />
        <EnquiryForm nameInputRef={nameInputRef} />
        <FaqAccordion />
        <ContactSection onEnquireFallback={scrollToEnquiry} />
      </main>

      <Footer />
    </div>
  );
}
