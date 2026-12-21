/**
 * Central business configuration for Girish Car Rentals – Version 1 Prototype.
 * Update fields below whenever business details change.
 */

export interface VehicleSpecification {
  label: string;
  value: string;
}

export interface WhyChooseUsItem {
  id: string;
  title: string;
  description: string;
  iconName: 'user-check' | 'message-square-text' | 'handshake' | 'phone-call';
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface BusinessConfig {
  brandName: string;
  ownerName: string;
  tagline: string;
  phoneNumber: string;
  /** Digits only with country code (no +, spaces, or dashes) */
  whatsappNumber: string;
  businessLocation: string;
  hero: {
    headline: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
  };
  images: {
    car: string;
    carAlt: string;
    owner: string;
    ownerAlt: string;
  };
  /**
   * Privacy overlay coordinates (in percentages of natural 615x806 car image)
   * covering the rear vehicle registration plate by default.
   */
  plateMask: {
    topPercent: number;
    leftPercent: number;
    widthPercent: number;
    heightPercent: number;
    rotateDeg: number;
  };
  vehicle: {
    heading: string;
    subtext: string;
    specs: VehicleSpecification[];
  };
  owner: {
    heading: string;
    name: string;
    bio: string;
  };
  about: {
    heading: string;
    lead: string;
    paragraphs: string[];
  };
  whyChooseUs: WhyChooseUsItem[];
  faqs: FaqItem[];
}

export const BUSINESS_CONFIG: BusinessConfig = {
  brandName: 'Girish Car Rentals',
  ownerName: 'Girish',
  tagline: 'Personal single-car rental service managed directly by Girish.',

  phoneNumber: '+91 62818 12392',
  whatsappNumber: '916281812392',
  businessLocation: '',

  hero: {
    headline: 'YOUR JOURNEY, OUR PRIORITY.',
    description:
      'Discover a comfortable and convenient car rental experience with Girish Car Rentals. Your journey starts here.',
    primaryCta: 'ENQUIRE ON WHATSAPP',
    secondaryCta: 'EXPLORE OUR CAR',
  },

  images: {
    car: '/assets/aistudio/Screenshot_2026-12-21_203324_31869815.png',
    carAlt:
      'Girish standing beside his dark sedan for Girish Car Rentals with the registration plate hidden for privacy',
    owner: '/assets/aistudio/Screenshot_2026-12-21_203039_80cb621e.png',
    ownerAlt: 'Portrait photograph of Girish, owner of Girish Car Rentals',
  },

  plateMask: {
    topPercent: 62.0,
    leftPercent: 1.2,
    widthPercent: 24.8,
    heightPercent: 7.8,
    rotateDeg: 2.2,
  },

  vehicle: {
    heading: 'Our Car',
    subtext:
      'Girish Car Rentals currently operates a single dedicated vehicle. Detailed specifications will be updated once confirmed by the owner.',
    specs: [
      { label: 'Vehicle model', value: 'Details coming soon.' },
      { label: 'Variant', value: 'Details coming soon.' },
      { label: 'Seating capacity', value: 'Details coming soon.' },
      { label: 'Fuel type', value: 'Details coming soon.' },
      { label: 'Transmission', value: 'Details coming soon.' },
    ],
  },

  owner: {
    heading: 'MEET THE OWNER.',
    name: 'GIRISH.',
    bio: "Hello, I'm Girish. I personally manage this car rental service and aim to make your rental enquiries simple and convenient. Feel free to contact me to discuss your travel requirements.",
  },

  about: {
    heading: 'A Personal Approach to Car Rental',
    lead: 'One vehicle, managed directly by its owner—with every enquiry handled person-to-person.',
    paragraphs: [
      'Girish Car Rentals is a personal car rental business operated by Girish. Instead of navigating call centers or multi-car marketplaces, you speak directly with the owner about your travel dates, pickup point, and destination.',
      'Submit your name, route (from where to where), and travel dates in the booking enquiry form below. Once submitted, you are redirected straight to Girish on WhatsApp with your details neatly prepared.',
    ],
  },

  whyChooseUs: [
    {
      id: 'personal-service',
      title: 'Personal Service',
      description:
        'Every enquiry is managed directly by Girish, giving you a straightforward and accountable point of contact from the first message.',
      iconName: 'user-check',
    },
    {
      id: 'simple-enquiries',
      title: 'Simple Enquiries',
      description:
        'Enter your name, pickup location, destination, and dates in one clean form to send a ready-formatted booking enquiry straight to WhatsApp.',
      iconName: 'message-square-text',
    },
    {
      id: 'one-to-one-attention',
      title: 'One-to-One Attention',
      description:
        'Because this is a single-car rental service, every travel requirement is discussed individually with care and clarity.',
      iconName: 'handshake',
    },
    {
      id: 'convenient-communication',
      title: 'Convenient Communication',
      description:
        'Call or message Girish directly on WhatsApp at +91 62818 12392 to discuss timing, pickup arrangements, and charges.',
      iconName: 'phone-call',
    },
  ],

  faqs: [
    {
      id: 'how-to-enquire',
      question: 'How can I enquire about renting the car?',
      answer:
        'Complete the booking enquiry form on this page with your name, mobile number, pickup location (From), destination (To), and travel dates. Submitting opens WhatsApp directly to Girish (+91 62818 12392) with your message pre-filled. Please note that sending an enquiry is not an automatic booking confirmation.',
    },
    {
      id: 'how-to-contact',
      question: 'How do I contact the owner?',
      answer:
        'You can call or message Girish directly on +91 62818 12392 via phone or WhatsApp using the links in the Contact section.',
    },
    {
      id: 'pickup-location',
      question: 'Where is the pickup location?',
      answer:
        'An exact fixed business address is not listed on this site. Enter your preferred pickup location (From) and destination (To) in the enquiry form so Girish can coordinate pickup arrangements directly with you.',
    },
    {
      id: 'rental-charges',
      question: 'What are the rental charges?',
      answer:
        'Rental charges are not published on this website. Please submit your travel dates, pickup location, and destination through the enquiry form so Girish can share accurate pricing based on your trip.',
    },
    {
      id: 'vehicle-availability',
      question: 'Is the vehicle available on my preferred date?',
      answer:
        'Live availability is not displayed online because this is a single-car personal rental service managed directly by Girish. Submit your preferred pickup and return dates in an enquiry, and Girish will confirm whether the car is available.',
    },
  ],
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Our Car', href: '#our-car' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
] as const;

export const isWhatsappConfigured = (): boolean => {
  const digits = BUSINESS_CONFIG.whatsappNumber.replace(/\D/g, '');
  return digits.length >= 8;
};

export const isPhoneConfigured = (): boolean => {
  const digits = BUSINESS_CONFIG.phoneNumber.replace(/\D/g, '');
  return digits.length >= 7;
};

export const isLocationConfigured = (): boolean => {
  return BUSINESS_CONFIG.businessLocation.trim().length > 0;
};
