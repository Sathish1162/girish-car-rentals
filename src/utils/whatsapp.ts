import { BUSINESS_CONFIG, isWhatsappConfigured } from '../config/business';

export interface EnquiryFormData {
  customerName: string;
  mobileNumber: string;
  pickupDate: string;
  returnDate: string;
  pickupLocation: string;
  destination: string;
  message: string;
}

export function formatReadableDate(isoDate: string): string {
  if (!isoDate) return '';
  const [year, month, day] = isoDate.split('-').map(Number);
  if (!year || !month || !day) return isoDate;
  const date = new Date(year, month - 1, day);
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function formatWhatsappEnquiryMessage(data: EnquiryFormData): string {
  const lines = [
    `Hello ${BUSINESS_CONFIG.ownerName},`,
    `I would like to book / enquire about a car rental with ${BUSINESS_CONFIG.brandName}.`,
    '',
    `Name: ${data.customerName.trim()}`,
    `Mobile: ${data.mobileNumber.trim()}`,
    `From: ${data.pickupLocation.trim()}`,
    `To: ${data.destination.trim()}`,
    `Pickup Date: ${formatReadableDate(data.pickupDate)}`,
    `Return Date: ${formatReadableDate(data.returnDate)}`,
  ];

  const trimmedMessage = data.message.trim();
  if (trimmedMessage) {
    lines.push(`Additional Message: ${trimmedMessage}`);
  }

  lines.push('');
  lines.push('Please confirm availability and rental charges.');
  lines.push('(Booking enquiry sent from Girish Car Rentals website.)');

  return lines.join('\n');
}

export function buildWhatsappUrl(messageText?: string): string | null {
  if (!isWhatsappConfigured()) return null;
  const digits = BUSINESS_CONFIG.whatsappNumber.replace(/\D/g, '');
  const text =
    messageText ??
    `Hello ${BUSINESS_CONFIG.ownerName}, I would like to enquire about renting your car through ${BUSINESS_CONFIG.brandName}.`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

export function getTodayIsoDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}
