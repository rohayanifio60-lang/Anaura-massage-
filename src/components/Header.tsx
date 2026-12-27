import { WhatsAppIcon } from './WhatsAppIcon';
import { WHATSAPP_DISPLAY_NUMBER, buildGeneralInquiryMessage, buildWhatsAppUrl } from '../utils/whatsapp';

interface HeaderProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

const NAV_ITEMS = [
  { id: 'beranda', label: 'Beranda' },
  { id: 'layanan', label: 'Layanan' },
  { id: 'tentang', label: 'Tentang' },
  { id: 'reservasi', label: 'Reservasi' },
];

export function Header({ activeSection, onNavigate }: HeaderProps) {
  const directWaUrl = buildWhatsAppUrl(buildGeneralInquiryMessage());

  return (
    <header className="sticky top-0 z-40 h-14 md:h-16 bg-[#F7F6F2]/92 backdrop-blur-md border-b border-[#E3E0D7]">
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
        <a
          href="#beranda"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('beranda');
          }}
          className="font-display text-2xl sm:text-[26px] font-semibold tracking-tight text-[#1D2622] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F5C4A] rounded"
        >
          Anaura
        </a>

        <nav aria-label="Navigasi utama" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.id);
                }}
                className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F5C4A] rounded ${
                  isActive
                    ? 'text-[#1F5C4A]'
                    : 'text-[#58635E] hover:text-[#1D2622]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-[2px] h-[1.5px] bg-[#1F5C4A]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href={directWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Hubungi Anaura melalui WhatsApp ${WHATSAPP_DISPLAY_NUMBER}`}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-white bg-[#1F5C4A] hover:bg-[#174638] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1F5C4A]"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span className="hidden sm:inline">Pesan WhatsApp</span>
            <span className="sm:hidden">{WHATSAPP_DISPLAY_NUMBER}</span>
          </a>
        </div>
      </div>
    </header>
  );
}
