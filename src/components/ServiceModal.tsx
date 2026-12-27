import { useEffect } from 'react';
import { X, Check } from 'lucide-react';
import type { SpaService } from '../data/services';
import { buildServiceInquiryMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ServiceModalProps {
  service: SpaService | null;
  onClose: () => void;
  onFillReservation: (serviceName: string) => void;
}

export function ServiceModal({ service, onClose, onFillReservation }: ServiceModalProps) {
  useEffect(() => {
    if (!service) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [service, onClose]);

  if (!service) return null;

  const waUrl = buildWhatsAppUrl(buildServiceInquiryMessage(service.name));

  return (
    <div
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-black/50 backdrop-blur-[2px] md:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-sheet-up relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-t-3xl md:rounded-2xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="md:hidden pt-3 pb-1 flex justify-center">
          <div className="w-10 h-1.5 rounded-full bg-[#D8D5CC]" aria-hidden="true" />
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup detail layanan"
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#1D2622] shadow-sm flex items-center justify-center cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F5C4A]"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        <div className="aspect-[16/9] max-h-[260px] sm:max-h-[300px] w-full bg-[#E5EFEA] overflow-hidden">
          <img
            src={service.image}
            alt={service.imageAlt}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-5 sm:p-7 pb-6">
          <p className="text-xs font-medium text-[#58635E]">
            <span>{service.index}</span>
            <span aria-hidden="true" className="mx-1.5">·</span>
            <span>{service.category}</span>
            <span aria-hidden="true" className="mx-1.5">·</span>
            <span>Pria &amp; Wanita</span>
            <span aria-hidden="true" className="mx-1.5">·</span>
            <span>Buka 24 Jam</span>
          </p>

          <h2
            id="service-modal-title"
            className="mt-1.5 font-display text-3xl sm:text-[34px] font-semibold text-[#1D2622]"
          >
            {service.name}
          </h2>

          <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#4C5651]">
            {service.description}
          </p>

          <div className="mt-5 pt-4 border-t border-[#ECEAE3]">
            <h3 className="font-sans text-sm font-semibold text-[#1D2622]">Manfaat Utama</h3>
            <ul className="mt-2.5 space-y-2">
              {service.benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-2.5 text-sm text-[#4C5651]">
                  <Check className="w-4 h-4 text-[#1F5C4A] mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded-xl bg-[#25D366] hover:bg-[#1EBE5A] text-white text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#25D366]"
            >
              <WhatsAppIcon className="w-5 h-5 shrink-0" />
              <span>Pesan Langsung via WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => {
                onClose();
                onFillReservation(service.name);
              }}
              className="inline-flex items-center justify-center px-5 py-3.5 min-h-[48px] rounded-xl border border-[#D4D0C5] hover:bg-[#F7F6F2] text-[#1D2622] text-sm font-medium transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F5C4A]"
            >
              Isi Detail Reservasi
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
