import { Home, CalendarCheck } from 'lucide-react';
import { LotusIcon } from './LotusIcon';
import { WhatsAppIcon } from './WhatsAppIcon';
import { buildGeneralInquiryMessage, buildWhatsAppUrl } from '../utils/whatsapp';

interface AndroidBottomNavProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export function AndroidBottomNav({ activeSection, onNavigate }: AndroidBottomNavProps) {
  const waUrl = buildWhatsAppUrl(buildGeneralInquiryMessage());

  const navItems = [
    { id: 'beranda', label: 'Beranda', icon: Home },
    { id: 'layanan', label: 'Layanan', icon: LotusIcon },
    { id: 'reservasi', label: 'Reservasi', icon: CalendarCheck },
  ];

  return (
    <nav
      aria-label="Menu navigasi bawah seluler"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#E3E0D7] shadow-[0_-4px_20px_rgba(22,35,31,0.06)] pb-safe"
    >
      <div className="grid grid-cols-4 h-16 items-center px-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            activeSection === item.id ||
            (item.id === 'beranda' && activeSection === 'tentang');

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className="flex flex-col items-center justify-center min-h-[48px] gap-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1F5C4A] rounded-lg"
            >
              <span
                className={`w-14 h-7 rounded-full flex items-center justify-center transition-colors duration-200 ${
                  isActive ? 'bg-[#DCE9E3] text-[#144436]' : 'bg-transparent text-[#58635E]'
                }`}
              >
                <Icon
                  className={item.id === 'layanan' ? 'w-[21px] h-[21px]' : 'w-[19px] h-[19px]'}
                  strokeWidth={item.id === 'layanan' ? (isActive ? 1.85 : 1.55) : (isActive ? 2.2 : 1.85)}
                  aria-hidden="true"
                />
              </span>
              <span
                className={`text-[11px] leading-none tracking-tight ${
                  isActive ? 'font-semibold text-[#144436]' : 'font-medium text-[#58635E]'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}

        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Pesan langsung melalui WhatsApp Anaura"
          className="flex flex-col items-center justify-center min-h-[48px] gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#25D366] rounded-lg"
        >
          <span className="w-14 h-7 rounded-full flex items-center justify-center bg-[#E4F8EC] text-[#128C43]">
            <WhatsAppIcon className="w-[19px] h-[19px]" />
          </span>
          <span className="text-[11px] leading-none font-semibold tracking-tight text-[#128C43]">
            WhatsApp
          </span>
        </a>
      </div>
    </nav>
  );
}
