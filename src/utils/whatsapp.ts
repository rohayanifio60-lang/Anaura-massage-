export const WHATSAPP_DISPLAY_NUMBER = '081401610376';

export type TherapistPreference = 'Bebas' | 'Wanita' | 'Pria';
export type LocationType = 'Rumah' | 'Hotel' | 'Apartemen';

export interface ReservationInput {
  customerName: string;
  serviceName: string;
  therapist: TherapistPreference;
  locationType: LocationType;
  areaOrAddress: string;
  preferredTime: string;
  notes?: string;
}

export interface ValidationErrors {
  serviceName?: string;
  areaOrAddress?: string;
}

/**
 * Normalizes an Indonesian phone number (e.g. 081401610376 or +62 814-0161-0376)
 * into international digits suitable for wa.me links.
 */
export function normalizeWhatsAppNumber(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.startsWith('0')) {
    return `62${digits.slice(1)}`;
  }
  if (digits.startsWith('62')) {
    return digits;
  }
  return `62${digits}`;
}

export const WHATSAPP_E164_NUMBER = normalizeWhatsAppNumber(WHATSAPP_DISPLAY_NUMBER);

/**
 * Builds an official wa.me link with an optional URL-encoded message.
 */
export function buildWhatsAppUrl(message?: string, phoneNumber: string = WHATSAPP_DISPLAY_NUMBER): string {
  const normalized = normalizeWhatsAppNumber(phoneNumber);
  const base = `https://wa.me/${normalized}`;
  if (!message || !message.trim()) {
    return base;
  }
  return `${base}?text=${encodeURIComponent(message.trim())}`;
}

/**
 * Creates a concise Indonesian inquiry message for a specific spa service.
 */
export function buildServiceInquiryMessage(serviceName: string): string {
  return `Halo Anaura Massage Home Spa, saya ingin menanyakan jadwal dan memesan layanan panggilan *${serviceName}*. Mohon informasinya, terima kasih.`;
}

/**
 * Creates a general greeting message for the floating WhatsApp button and hero CTAs.
 */
export function buildGeneralInquiryMessage(): string {
  return 'Halo Anaura Massage Home Spa, saya ingin memesan layanan pijat panggilan 24 jam. Mohon informasi ketersediaan terapisnya.';
}

/**
 * Formats a complete reservation inquiry message without any pricing details.
 */
export function buildReservationMessage(input: ReservationInput): string {
  const lines = [
    'Halo Anaura Massage Home Spa, saya ingin melakukan reservasi pijat panggilan:',
    '',
    `Layanan: ${input.serviceName.trim()}`,
    `Preferensi Terapis: ${input.therapist}`,
    `Jenis Lokasi: ${input.locationType}`,
    `Area / Alamat: ${input.areaOrAddress.trim()}`,
    `Waktu Diinginkan: ${input.preferredTime.trim() || 'Secepatnya / Hari ini'}`,
  ];

  if (input.customerName.trim()) {
    lines.splice(2, 0, `Nama: ${input.customerName.trim()}`);
  }

  if (input.notes && input.notes.trim()) {
    lines.push(`Catatan: ${input.notes.trim()}`);
  }

  lines.push('', 'Mohon konfirmasi ketersediaan terapis. Terima kasih.');
  return lines.join('\n');
}

/**
 * Validates required reservation fields before generating the booking link.
 */
export function validateReservationInput(input: Pick<ReservationInput, 'serviceName' | 'areaOrAddress'>): ValidationErrors {
  const errors: ValidationErrors = {};

  if (!input.serviceName.trim()) {
    errors.serviceName = 'Silakan pilih salah satu layanan terlebih dahulu.';
  }

  if (input.areaOrAddress.trim().length < 4) {
    errors.areaOrAddress = 'Mohon tuliskan nama area, kelurahan, atau nama hotel/apartemen.';
  }

  return errors;
}
