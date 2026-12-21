import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  ExternalLink,
  MessageCircle,
  RotateCcw,
} from 'lucide-react';
import { BUSINESS_CONFIG, isWhatsappConfigured } from '../config/business';
import {
  buildWhatsappUrl,
  EnquiryFormData,
  formatWhatsappEnquiryMessage,
  getTodayIsoDate,
} from '../utils/whatsapp';

interface EnquiryFormProps {
  nameInputRef: React.RefObject<HTMLInputElement | null>;
}

type FormErrors = Partial<Record<keyof EnquiryFormData, string>>;

const INITIAL_FORM: EnquiryFormData = {
  customerName: '',
  mobileNumber: '',
  pickupDate: '',
  returnDate: '',
  pickupLocation: '',
  destination: '',
  message: '',
};

export const EnquiryForm: React.FC<EnquiryFormProps> = ({ nameInputRef }) => {
  const [formData, setFormData] = useState<EnquiryFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const todayIso = useMemo(() => getTodayIsoDate(), []);
  const whatsappConfigured = isWhatsappConfigured();

  const validate = (values: EnquiryFormData): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!values.customerName.trim()) {
      nextErrors.customerName = 'Please enter your name.';
    } else if (values.customerName.trim().length < 2) {
      nextErrors.customerName = 'Name must be at least 2 characters.';
    }

    const mobileDigits = values.mobileNumber.replace(/\D/g, '');
    if (!values.mobileNumber.trim()) {
      nextErrors.mobileNumber = 'Please enter your mobile number.';
    } else if (mobileDigits.length < 10 || mobileDigits.length > 15) {
      nextErrors.mobileNumber = 'Enter a valid mobile number (10 to 15 digits).';
    }

    if (!values.pickupLocation.trim()) {
      nextErrors.pickupLocation = 'Please enter where your trip starts (From).';
    }

    if (!values.destination.trim()) {
      nextErrors.destination = 'Please enter your destination (To).';
    }

    if (!values.pickupDate) {
      nextErrors.pickupDate = 'Please select a pickup date.';
    } else if (values.pickupDate < todayIso) {
      nextErrors.pickupDate = 'Pickup date cannot be in the past.';
    }

    if (!values.returnDate) {
      nextErrors.returnDate = 'Please select a return date.';
    } else if (values.pickupDate && values.returnDate < values.pickupDate) {
      nextErrors.returnDate = 'Return date must be on or after the pickup date.';
    }

    return nextErrors;
  };

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;
    const field = name as keyof EnquiryFormData;

    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    if (errors[field]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[field];
        return updated;
      });
    }

    if (field === 'pickupDate' && errors.returnDate && formData.returnDate >= value) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated.returnDate;
        return updated;
      });
    }
  };

  const triggerWhatsappRedirect = (url: string) => {
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setSubmittedMessage(null);
      return;
    }

    const formatted = formatWhatsappEnquiryMessage(formData);
    setSubmittedMessage(formatted);
    setCopied(false);

    const url = buildWhatsappUrl(formatted);
    if (url) {
      triggerWhatsappRedirect(url);
    }
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM);
    setErrors({});
    setSubmittedMessage(null);
    setCopied(false);
  };

  const handleCopyMessage = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = submittedMessage;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2500);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  const whatsappUrl = submittedMessage ? buildWhatsappUrl(submittedMessage) : null;

  const inputBaseClass =
    'w-full bg-[#0B0B0B] border text-[#F5F3EE] placeholder:text-[#736F66] px-4 py-3.5 text-[15px] rounded-sm transition-colors focus:outline-none focus:border-[#C9A44C] min-h-[48px]';

  return (
    <section
      id="enquiry"
      className="py-20 sm:py-28 bg-[#151515] border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-[0.03em] text-[#F5F3EE] leading-[1.15] text-balance">
              Book &amp; Enquire on WhatsApp
            </h2>
            <div className="mt-6 h-[2px] w-16 bg-[#C9A44C]" aria-hidden="true" />
            <p className="mt-6 text-base sm:text-[17px] leading-[1.7] text-[#B8B4AA] max-w-md">
              Fill in your name, route (from where to where), and travel dates. When you submit, you will be redirected straight to {BUSINESS_CONFIG.ownerName} on WhatsApp ({BUSINESS_CONFIG.phoneNumber}).
            </p>

            <div className="mt-8 pt-6 border-t border-white/10 space-y-3 text-[15px] text-[#B8B4AA]">
              <p className="leading-relaxed">
                <strong className="text-[#F5F3EE] font-semibold">
                  Enquiry only — not an automatic confirmation:
                </strong>{' '}
                Your details open in WhatsApp so {BUSINESS_CONFIG.ownerName} can personally confirm availability and rental charges.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-[#0B0B0B] border border-white/10 p-6 sm:p-9 lg:p-10">
              {!submittedMessage ? (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="customerName"
                        className="block text-sm font-medium text-[#E3E0D8] mb-2"
                      >
                        Your name <span className="text-[#C9A44C]">*</span>
                      </label>
                      <input
                        ref={nameInputRef}
                        id="customerName"
                        name="customerName"
                        type="text"
                        autoComplete="name"
                        value={formData.customerName}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        aria-invalid={Boolean(errors.customerName)}
                        aria-describedby={
                          errors.customerName ? 'customerName-error' : undefined
                        }
                        className={`${inputBaseClass} ${
                          errors.customerName ? 'border-red-400/80' : 'border-white/18'
                        }`}
                      />
                      {errors.customerName && (
                        <p
                          id="customerName-error"
                          role="alert"
                          className="mt-1.5 text-xs sm:text-sm text-red-300 flex items-center gap-1.5"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.customerName}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="mobileNumber"
                        className="block text-sm font-medium text-[#E3E0D8] mb-2"
                      >
                        Mobile number <span className="text-[#C9A44C]">*</span>
                      </label>
                      <input
                        id="mobileNumber"
                        name="mobileNumber"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        value={formData.mobileNumber}
                        onChange={handleChange}
                        placeholder="Enter your mobile number"
                        aria-invalid={Boolean(errors.mobileNumber)}
                        aria-describedby={
                          errors.mobileNumber ? 'mobileNumber-error' : undefined
                        }
                        className={`${inputBaseClass} tabular-nums ${
                          errors.mobileNumber ? 'border-red-400/80' : 'border-white/18'
                        }`}
                      />
                      {errors.mobileNumber && (
                        <p
                          id="mobileNumber-error"
                          role="alert"
                          className="mt-1.5 text-xs sm:text-sm text-red-300 flex items-center gap-1.5"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.mobileNumber}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="pickupLocation"
                        className="block text-sm font-medium text-[#E3E0D8] mb-2"
                      >
                        From (Pickup location){' '}
                        <span className="text-[#C9A44C]">*</span>
                      </label>
                      <input
                        id="pickupLocation"
                        name="pickupLocation"
                        type="text"
                        value={formData.pickupLocation}
                        onChange={handleChange}
                        placeholder="Starting city, area, or landmark"
                        aria-invalid={Boolean(errors.pickupLocation)}
                        aria-describedby={
                          errors.pickupLocation
                            ? 'pickupLocation-error'
                            : undefined
                        }
                        className={`${inputBaseClass} ${
                          errors.pickupLocation ? 'border-red-400/80' : 'border-white/18'
                        }`}
                      />
                      {errors.pickupLocation && (
                        <p
                          id="pickupLocation-error"
                          role="alert"
                          className="mt-1.5 text-xs sm:text-sm text-red-300 flex items-center gap-1.5"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.pickupLocation}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="destination"
                        className="block text-sm font-medium text-[#E3E0D8] mb-2"
                      >
                        To (Destination) <span className="text-[#C9A44C]">*</span>
                      </label>
                      <input
                        id="destination"
                        name="destination"
                        type="text"
                        value={formData.destination}
                        onChange={handleChange}
                        placeholder="Where are you travelling?"
                        aria-invalid={Boolean(errors.destination)}
                        aria-describedby={
                          errors.destination ? 'destination-error' : undefined
                        }
                        className={`${inputBaseClass} ${
                          errors.destination ? 'border-red-400/80' : 'border-white/18'
                        }`}
                      />
                      {errors.destination && (
                        <p
                          id="destination-error"
                          role="alert"
                          className="mt-1.5 text-xs sm:text-sm text-red-300 flex items-center gap-1.5"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.destination}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="pickupDate"
                        className="block text-sm font-medium text-[#E3E0D8] mb-2"
                      >
                        Pickup date <span className="text-[#C9A44C]">*</span>
                      </label>
                      <input
                        id="pickupDate"
                        name="pickupDate"
                        type="date"
                        min={todayIso}
                        value={formData.pickupDate}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.pickupDate)}
                        aria-describedby={
                          errors.pickupDate ? 'pickupDate-error' : undefined
                        }
                        className={`${inputBaseClass} tabular-nums ${
                          errors.pickupDate ? 'border-red-400/80' : 'border-white/18'
                        }`}
                      />
                      {errors.pickupDate && (
                        <p
                          id="pickupDate-error"
                          role="alert"
                          className="mt-1.5 text-xs sm:text-sm text-red-300 flex items-center gap-1.5"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.pickupDate}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="returnDate"
                        className="block text-sm font-medium text-[#E3E0D8] mb-2"
                      >
                        Return date <span className="text-[#C9A44C]">*</span>
                      </label>
                      <input
                        id="returnDate"
                        name="returnDate"
                        type="date"
                        min={formData.pickupDate || todayIso}
                        value={formData.returnDate}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.returnDate)}
                        aria-describedby={
                          errors.returnDate ? 'returnDate-error' : undefined
                        }
                        className={`${inputBaseClass} tabular-nums ${
                          errors.returnDate ? 'border-red-400/80' : 'border-white/18'
                        }`}
                      />
                      {errors.returnDate && (
                        <p
                          id="returnDate-error"
                          role="alert"
                          className="mt-1.5 text-xs sm:text-sm text-red-300 flex items-center gap-1.5"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.returnDate}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-[#E3E0D8] mb-2"
                    >
                      Additional message{' '}
                      <span className="text-[#A8A49B] font-normal">(optional)</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Preferred pickup time, trip notes, or questions for Girish"
                      className={`${inputBaseClass} border-white/18 resize-y min-h-[108px]`}
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2.5 px-8 py-4 text-sm sm:text-[15px] font-semibold tracking-[0.02em] text-[#0B0B0B] bg-[#C9A44C] hover:bg-[#D8B660] transition-colors rounded-sm min-h-[52px] whitespace-nowrap cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={2.2} />
                      <span>Submit &amp; Open WhatsApp</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center justify-center gap-2 px-5 py-4 text-sm sm:text-[15px] font-medium text-[#B8B4AA] hover:text-[#F5F3EE] border border-white/18 hover:border-white/35 transition-colors rounded-sm min-h-[52px] whitespace-nowrap cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4 shrink-0" strokeWidth={1.75} />
                      <span>Clear Form</span>
                    </button>
                  </div>
                </form>
              ) : (
                <div className="space-y-6" role="status" aria-live="polite">
                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-[0.03em] text-[#F5F3EE]">
                      {whatsappConfigured
                        ? 'Redirecting to WhatsApp...'
                        : 'Enquiry Message Prepared'}
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#B8B4AA]">
                      {whatsappConfigured
                        ? `Your booking enquiry has been prepared for ${BUSINESS_CONFIG.ownerName} (${BUSINESS_CONFIG.phoneNumber}). If WhatsApp did not open automatically, click Open WhatsApp below. Please note this enquiry is subject to owner confirmation.`
                        : 'Copy your formatted enquiry message below.'}
                    </p>
                  </div>

                  <div className="bg-[#151515] border border-white/12 p-5">
                    <p className="text-xs sm:text-sm font-semibold text-[#C9A44C] mb-3">
                      Formatted WhatsApp Message
                    </p>
                    <pre className="whitespace-pre-wrap font-sans text-[15px] leading-relaxed text-[#E3E0D8]">
                      {submittedMessage}
                    </pre>
                  </div>

                  <div className="flex flex-col sm:flex-row flex-wrap gap-3">
                    {whatsappConfigured && whatsappUrl && (
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm sm:text-[15px] font-semibold text-[#0B0B0B] bg-[#C9A44C] hover:bg-[#D8B660] transition-colors rounded-sm min-h-[50px] whitespace-nowrap"
                      >
                        <ExternalLink className="w-4 h-4 shrink-0" strokeWidth={2} />
                        <span>Open WhatsApp</span>
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-[15px] font-semibold text-[#F5F3EE] border border-white/25 hover:border-[#C9A44C] hover:text-[#C9A44C] rounded-sm transition-colors min-h-[50px] whitespace-nowrap cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4 shrink-0" strokeWidth={2} />
                          <span>Message Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4 shrink-0" strokeWidth={2} />
                          <span>Copy Enquiry Message</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => setSubmittedMessage(null)}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm sm:text-[15px] font-medium text-[#B8B4AA] hover:text-[#F5F3EE] border border-white/15 hover:border-white/30 transition-colors rounded-sm min-h-[50px] whitespace-nowrap cursor-pointer"
                    >
                      <span>Edit Details</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
