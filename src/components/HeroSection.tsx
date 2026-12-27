import { useState } from 'react';
import { ArrowDownRight } from 'lucide-react';
import { HERO_MEDIA, HIGHLIGHT_ITEMS } from '../data/services';
import { WHATSAPP_DISPLAY_NUMBER, buildGeneralInquiryMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

interface HeroSectionProps {
  onExploreServices: () => void;
}

export function HeroSection({ onExploreServices }: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);
  const heroWaUrl = buildWhatsAppUrl(buildGeneralInquiryMessage());

  return (
    <section id="beranda" className="scroll-mt-16 pt-6 pb-12 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-20 border-b border-[#E3E0D7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs sm:text-[13px] font-medium text-[#58635E] mb-3 sm:mb-4">
              Khusus Panggilan · Buka 24 Jam · Pria &amp; Wanita
            </p>

            <h1 className="font-display text-[clamp(2.35rem,4.8vw,4.15rem)] leading-[1.06] font-semibold tracking-[-0.02em] text-[#1D2622] text-balance max-w-xl">
              Anaura Massage Home Spa
            </h1>

            <p className="mt-4 sm:mt-5 text-[14.5px] sm:text-base leading-[1.65] text-[#4C5651] max-w-lg">
              Layanan pijat dan home spa panggilan profesional yang datang langsung ke rumah, hotel, atau apartemen Anda. Tersedia terapis pria dan wanita berpengalaman selama 24 jam penuh — pemesanan mudah langsung melalui WhatsApp.
            </p>

            <div className="mt-6 sm:mt-8 flex items-center gap-2.5 sm:gap-4 flex-wrap">
              <a
                href={heroWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 sm:py-3.5 min-h-[48px] rounded-xl bg-[#1F5C4A] hover:bg-[#174638] text-white text-[13.5px] sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1F5C4A]"
              >
                <WhatsAppIcon className="w-[18px] h-[18px] sm:w-5 sm:h-5 shrink-0" />
                <span>Pesan via WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={onExploreServices}
                className="inline-flex items-center gap-1 px-3 sm:px-4 py-3 min-h-[48px] text-[13.5px] sm:text-sm font-medium text-[#1D2622] hover:text-[#1F5C4A] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F5C4A] rounded-lg"
              >
                <span>Lihat Layanan</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <p className="mt-6 text-[13px] text-[#58635E]">
              WhatsApp resmi:{' '}
              <a
                href={heroWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#1D2622] hover:text-[#1F5C4A] underline underline-offset-4 decoration-[#CFCBC0] tabular-nums"
              >
                {WHATSAPP_DISPLAY_NUMBER}
              </a>
            </p>
          </div>

          <div className="lg:col-span-6 flex">
            <div className="relative w-full aspect-[4/3] lg:aspect-auto lg:min-h-[440px] rounded-2xl overflow-hidden bg-[#E5EFEA]">
              {!imageError ? (
                <img
                  src={HERO_MEDIA.image}
                  alt={HERO_MEDIA.alt}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#E5EFEA] to-[#D6E1DB]">
                  <span className="font-display text-3xl font-semibold text-[#1F5C4A]">Anaura Home Spa</span>
                  <span className="mt-2 text-sm text-[#4C5651]">Pijat Panggilan Profesional 24 Jam</span>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/55 via-black/20 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between text-white">
                <div>
                  <p className="text-xs font-medium text-white/90">Layanan Panggilan Eksklusif</p>
                  <p className="font-display text-xl sm:text-2xl font-medium leading-tight mt-0.5">
                    Kenyamanan spa di ruang Anda sendiri
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 sm:mt-12 pt-8 border-t border-[#E3E0D7] grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {HIGHLIGHT_ITEMS.map((item) => (
            <div key={item.label} className="min-w-0">
              <p className="text-xs font-medium text-[#58635E]">{item.label}</p>
              <p className="mt-1 text-base sm:text-lg font-semibold text-[#1D2622] tracking-tight tabular-nums">
                {item.value}
              </p>
              <p className="mt-0.5 text-[13px] text-[#58635E] tabular-nums">{item.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
