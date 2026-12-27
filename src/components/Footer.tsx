import { SPA_SERVICES } from '../data/services';
import {
  WHATSAPP_DISPLAY_NUMBER,
  buildGeneralInquiryMessage,
  buildServiceInquiryMessage,
  buildWhatsAppUrl,
} from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const generalWaUrl = buildWhatsAppUrl(buildGeneralInquiryMessage());

  return (
    <footer className="bg-[#16231F] text-[#DCE4E0] pt-14 pb-24 md:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/12">
          <div className="lg:col-span-5">
            <a
              href="#beranda"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('beranda');
              }}
              className="font-display text-3xl font-semibold text-white tracking-tight"
            >
              Anaura Massage Home Spa
            </a>
            <p className="mt-3 text-sm leading-relaxed text-[#A9B9B2] max-w-sm">
              Layanan pijat dan home spa panggilan profesional untuk pria dan wanita. Buka 24 jam penuh langsung ke rumah, hotel, atau apartemen Anda.
            </p>
            <a
              href={generalWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#7CE5A6] hover:text-white transition-colors tabular-nums"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>{WHATSAPP_DISPLAY_NUMBER}</span>
            </a>
          </div>

          <div className="lg:col-span-4">
            <h3 className="font-sans text-sm font-semibold text-white">Layanan Tersedia</h3>
            <ul className="mt-3.5 space-y-2.5 text-sm text-[#B7C5BF]">
              {SPA_SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href={buildWhatsAppUrl(buildServiceInquiryMessage(service.name))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-sans text-sm font-semibold text-white">Informasi</h3>
            <ul className="mt-3.5 space-y-2.5 text-sm text-[#B7C5BF]">
              <li>Buka 24 Jam Setiap Hari</li>
              <li>Khusus Layanan Panggilan</li>
              <li>Terapis Pria &amp; Wanita</li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('reservasi')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Formulir Reservasi
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#9AA9A2]">
          <p>&copy; {new Date().getFullYear()} Anaura Massage Home Spa. Seluruh hak cipta dilindungi.</p>
          <p className="tabular-nums">WhatsApp Resmi: {WHATSAPP_DISPLAY_NUMBER}</p>
        </div>
      </div>
    </footer>
  );
}
