import { WhatsAppIcon } from './WhatsAppIcon';
import { WHATSAPP_DISPLAY_NUMBER, buildGeneralInquiryMessage, buildWhatsAppUrl } from '../utils/whatsapp';

export function FloatingWhatsAppButton() {
  const waUrl = buildWhatsAppUrl(buildGeneralInquiryMessage());

  return (
    <a
      href={waUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat WhatsApp resmi Anaura ${WHATSAPP_DISPLAY_NUMBER}`}
      className="group fixed bottom-[76px] right-4 md:bottom-6 md:right-6 z-40 inline-flex items-center justify-center gap-2.5 h-[52px] w-[52px] md:w-auto md:px-4 rounded-full bg-[#25D366] hover:bg-[#1EBE5A] text-white ring-2 ring-white/85 shadow-[0_8px_24px_rgba(37,211,102,0.38)] hover:shadow-[0_10px_28px_rgba(30,190,90,0.46)] transition-all duration-200 hover:-translate-y-0.5 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#25D366]"
    >
      <WhatsAppIcon className="w-7 h-7 md:w-6 md:h-6 shrink-0" />
      <span className="hidden md:inline text-sm font-semibold whitespace-nowrap">
        WhatsApp
      </span>
    </a>
  );
}
