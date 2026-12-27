import test from 'node:test';
import assert from 'node:assert/strict';
import {
  WHATSAPP_DISPLAY_NUMBER,
  normalizeWhatsAppNumber,
  buildWhatsAppUrl,
  buildServiceInquiryMessage,
  buildReservationMessage,
  validateReservationInput,
} from './whatsapp';

test('normalizes Indonesian WhatsApp numbers accurately', () => {
  assert.equal(normalizeWhatsAppNumber(WHATSAPP_DISPLAY_NUMBER), '6281401610376');
  assert.equal(normalizeWhatsAppNumber('+62 814-0161-0376'), '6281401610376');
  assert.equal(normalizeWhatsAppNumber('6281401610376'), '6281401610376');
});

test('builds encoded wa.me URL for direct service inquiry', () => {
  const message = buildServiceInquiryMessage('Deep Tissue Massage');
  const url = buildWhatsAppUrl(message);
  assert.ok(url.startsWith('https://wa.me/6281401610376?text='));
  assert.ok(decodeURIComponent(url).includes('Deep Tissue Massage'));
  assert.ok(!/rp\s*\d/i.test(message));
});

test('formats full reservation message without pricing', () => {
  const msg = buildReservationMessage({
    customerName: 'Raka',
    serviceName: 'Swedish Massage',
    therapist: 'Wanita',
    locationType: 'Hotel',
    areaOrAddress: 'Hotel Kempinski Kamar 1204',
    preferredTime: 'Malam ini pukul 21.00',
    notes: 'Tekanan sedang',
  });
  assert.ok(msg.includes('Nama: Raka'));
  assert.ok(msg.includes('Layanan: Swedish Massage'));
  assert.ok(msg.includes('Preferensi Terapis: Wanita'));
  assert.ok(msg.includes('Jenis Lokasi: Hotel'));
  assert.ok(msg.includes('Catatan: Tekanan sedang'));
  assert.ok(!/rp|harga|tarif/i.test(msg));
});

test('validates required reservation fields properly', () => {
  const emptyErrors = validateReservationInput({ serviceName: '', areaOrAddress: '' });
  assert.ok(emptyErrors.serviceName);
  assert.ok(emptyErrors.areaOrAddress);

  const shortErrors = validateReservationInput({ serviceName: 'Body Massage', areaOrAddress: 'ab' });
  assert.equal(shortErrors.serviceName, undefined);
  assert.ok(shortErrors.areaOrAddress);

  const validErrors = validateReservationInput({
    serviceName: 'Body Massage',
    areaOrAddress: 'Kemang, Jakarta Selatan',
  });
  assert.deepEqual(validErrors, {});
});
