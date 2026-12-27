import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, MessageCircle } from 'lucide-react';
import { SPA_SERVICES } from '../data/services';
import {
  WHATSAPP_DISPLAY_NUMBER,
  buildReservationMessage,
  buildWhatsAppUrl,
  validateReservationInput,
  type LocationType,
  type TherapistPreference,
  type ValidationErrors,
} from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ReservationSectionProps {
  selectedServiceName: string;
  onServiceChange: (serviceName: string) => void;
}

const THERAPIST_OPTIONS: TherapistPreference[] = ['Bebas', 'Wanita', 'Pria'];
const LOCATION_OPTIONS: LocationType[] = ['Rumah', 'Hotel', 'Apartemen'];

export function ReservationSection({ selectedServiceName, onServiceChange }: ReservationSectionProps) {
  const [customerName, setCustomerName] = useState('');
  const [therapist, setTherapist] = useState<TherapistPreference>('Bebas');
  const [locationType, setLocationType] = useState<LocationType>('Rumah');
  const [areaOrAddress, setAreaOrAddress] = useState('');
  const [preferredTime, setPreferredTime] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [readyMessage, setReadyMessage] = useState<string | null>(null);

  useEffect(() => {
    setReadyMessage(null);
  }, [selectedServiceName, customerName, therapist, locationType, areaOrAddress, preferredTime, notes]);

  const previewMessage = buildReservationMessage({
    customerName,
    serviceName: selectedServiceName || SPA_SERVICES[0].name,
    therapist,
    locationType,
    areaOrAddress: areaOrAddress.trim() || '(Belum diisi)',
    preferredTime: preferredTime.trim() || 'Secepatnya / Hari ini',
    notes,
  });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateReservationInput({
      serviceName: selectedServiceName,
      areaOrAddress,
    });
    setErrors(validation);

    if (Object.keys(validation).length > 0) {
      setReadyMessage(null);
      return;
    }

    const finalMessage = buildReservationMessage({
      customerName,
      serviceName: selectedServiceName,
      therapist,
      locationType,
      areaOrAddress,
      preferredTime,
      notes,
    });
    setReadyMessage(finalMessage);
  };

  const isAreaValid = areaOrAddress.trim().length >= 4 && selectedServiceName.trim().length > 0;
  const directSendUrl = buildWhatsAppUrl(readyMessage ?? previewMessage);

  return (
    <section id="reservasi" className="scroll-mt-16 py-14 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl mb-10">
          <p className="text-xs sm:text-[13px] font-medium text-[#58635E]">Reservasi Cepat</p>
          <h2 className="mt-2 font-display text-[clamp(2rem,3.6vw,3rem)] leading-[1.1] font-semibold tracking-tight text-[#1D2622] text-balance">
            Susun pesan pemesanan langsung ke WhatsApp
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#58635E]">
            Isi detail panggilan di bawah ini untuk menyiapkan pesan otomatis ke nomor resmi{' '}
            <span className="font-semibold text-[#1D2622] tabular-nums">{WHATSAPP_DISPLAY_NUMBER}</span>.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-7 bg-white border border-[#E3E0D7] rounded-2xl p-5 sm:p-8 space-y-6"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="res-service" className="block text-sm font-medium text-[#1D2622] mb-2">
                  Pilih Layanan
                </label>
                <select
                  id="res-service"
                  value={selectedServiceName}
                  onChange={(e) => {
                    onServiceChange(e.target.value);
                    if (errors.serviceName) {
                      setErrors((prev) => ({ ...prev, serviceName: undefined }));
                    }
                  }}
                  className="w-full h-12 px-3.5 rounded-xl border border-[#D4D0C5] bg-[#FAFAF7] text-sm text-[#1D2622] focus:outline-none focus:ring-2 focus:ring-[#1F5C4A] focus:border-[#1F5C4A]"
                >
                  <option value="">-- Pilih layanan --</option>
                  {SPA_SERVICES.map((service) => (
                    <option key={service.id} value={service.name}>
                      {service.name}
                    </option>
                  ))}
                </select>
                {errors.serviceName && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-[#A63A3A]">
                    {errors.serviceName}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="res-name" className="block text-sm font-medium text-[#1D2622] mb-2">
                  Nama Anda <span className="font-normal text-[#58635E]">(opsional)</span>
                </label>
                <input
                  id="res-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Contoh: Raka Pratama"
                  className="w-full h-12 px-3.5 rounded-xl border border-[#D4D0C5] bg-[#FAFAF7] text-sm text-[#1D2622] placeholder:text-[#8A928E] focus:outline-none focus:ring-2 focus:ring-[#1F5C4A] focus:border-[#1F5C4A]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <fieldset>
                <legend className="block text-sm font-medium text-[#1D2622] mb-2">
                  Preferensi Terapis
                </legend>
                <div className="grid grid-cols-3 gap-2">
                  {THERAPIST_OPTIONS.map((option) => {
                    const active = therapist === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setTherapist(option)}
                        className={`h-11 rounded-xl text-xs sm:text-sm font-medium border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F5C4A] ${
                          active
                            ? 'bg-[#1F5C4A] border-[#1F5C4A] text-white'
                            : 'bg-[#FAFAF7] border-[#D4D0C5] text-[#4C5651] hover:border-[#1F5C4A]'
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <fieldset>
                <legend className="block text-sm font-medium text-[#1D2622] mb-2">
                  Jenis Lokasi
                </legend>
                <div className="grid grid-cols-3 gap-2">
                  {LOCATION_OPTIONS.map((option) => {
                    const active = locationType === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setLocationType(option)}
                        className={`h-11 rounded-xl text-xs sm:text-sm font-medium border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F5C4A] ${
                          active
                            ? 'bg-[#1F5C4A] border-[#1F5C4A] text-white'
                            : 'bg-[#FAFAF7] border-[#D4D0C5] text-[#4C5651] hover:border-[#1F5C4A]'
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="res-area" className="block text-sm font-medium text-[#1D2622] mb-2">
                  Area / Nama Hotel / Apartemen
                </label>
                <input
                  id="res-area"
                  type="text"
                  required
                  value={areaOrAddress}
                  onChange={(e) => {
                    setAreaOrAddress(e.target.value);
                    if (errors.areaOrAddress) {
                      setErrors((prev) => ({ ...prev, areaOrAddress: undefined }));
                    }
                  }}
                  placeholder="Contoh: Kemang / Hotel / Tower A"
                  className={`w-full h-12 px-3.5 rounded-xl border bg-[#FAFAF7] text-sm text-[#1D2622] placeholder:text-[#8A928E] focus:outline-none focus:ring-2 focus:ring-[#1F5C4A] ${
                    errors.areaOrAddress ? 'border-[#A63A3A]' : 'border-[#D4D0C5]'
                  }`}
                />
                {errors.areaOrAddress && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-[#A63A3A]">
                    {errors.areaOrAddress}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="res-time" className="block text-sm font-medium text-[#1D2622] mb-2">
                  Waktu Diinginkan <span className="font-normal text-[#58635E]">(opsional)</span>
                </label>
                <input
                  id="res-time"
                  type="text"
                  value={preferredTime}
                  onChange={(e) => setPreferredTime(e.target.value)}
                  placeholder="Contoh: Malam ini jam 21.00"
                  className="w-full h-12 px-3.5 rounded-xl border border-[#D4D0C5] bg-[#FAFAF7] text-sm text-[#1D2622] placeholder:text-[#8A928E] focus:outline-none focus:ring-2 focus:ring-[#1F5C4A] focus:border-[#1F5C4A]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="res-notes" className="block text-sm font-medium text-[#1D2622] mb-2">
                Catatan Tambahan <span className="font-normal text-[#58635E]">(opsional)</span>
              </label>
              <textarea
                id="res-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Contoh: tekanan pijat sedang, fokus area bahu dan punggung"
                className="w-full p-3.5 rounded-xl border border-[#D4D0C5] bg-[#FAFAF7] text-sm text-[#1D2622] placeholder:text-[#8A928E] focus:outline-none focus:ring-2 focus:ring-[#1F5C4A] focus:border-[#1F5C4A] resize-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-xl bg-[#1F5C4A] hover:bg-[#174638] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1F5C4A]"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Siapkan Pesan WhatsApp</span>
              </button>

              {isAreaValid && (
                <a
                  href={directSendUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded-xl bg-[#25D366] hover:bg-[#1EBE5A] text-white text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#25D366]"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>Kirim Sekarang</span>
                </a>
              )}
            </div>

            {readyMessage && (
              <div
                role="status"
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl bg-[#E5EFEA] border border-[#C3D8CE] text-sm text-[#184437]"
              >
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-[#1F5C4A]" aria-hidden="true" />
                  <p className="font-medium">
                    Pesan reservasi Anda sudah siap dikirim ke WhatsApp Anaura.
                  </p>
                </div>
                <a
                  href={directSendUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 min-h-[40px] rounded-lg bg-[#25D366] hover:bg-[#1EBE5A] text-white text-xs font-semibold whitespace-nowrap shrink-0 transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>Buka WhatsApp</span>
                </a>
              </div>
            )}
          </form>

          <aside className="lg:col-span-5 bg-[#16231F] text-[#F2F1EC] rounded-2xl p-6 sm:p-8 flex flex-col">
            <p className="text-xs font-medium text-[#A9B9B2]">Pratinjau Pesan Otomatis</p>
            <h3 className="mt-1.5 font-display text-2xl sm:text-[26px] font-medium text-white">
              Siap dikirim ke {WHATSAPP_DISPLAY_NUMBER}
            </h3>

            <pre
              data-testid="whatsapp-preview"
              className="mt-5 p-4 rounded-xl bg-white/8 text-[13px] leading-relaxed font-sans whitespace-pre-wrap text-[#E9EFEA] border border-white/10"
            >
              {readyMessage ?? previewMessage}
            </pre>

            <a
              href={directSendUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 min-h-[48px] rounded-xl bg-[#25D366] hover:bg-[#1EBE5A] text-white text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#16231F] focus-visible:ring-[#25D366]"
            >
              <WhatsAppIcon className="w-5 h-5 shrink-0" />
              <span>Lanjut ke WhatsApp</span>
            </a>

            <p className="mt-4 text-xs leading-relaxed text-[#A9B9B2]">
              Buka 24 jam khusus layanan panggilan ke rumah, hotel, dan apartemen untuk pria maupun wanita.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
