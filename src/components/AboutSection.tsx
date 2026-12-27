import { BOOKING_STEPS } from '../data/services';
import { WHATSAPP_DISPLAY_NUMBER, buildGeneralInquiryMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

export function AboutSection() {
  const waUrl = buildWhatsAppUrl(buildGeneralInquiryMessage());

  return (
    <section id="tentang" className="scroll-mt-16 py-14 sm:py-20 lg:py-24 bg-[#EFEEE8] border-y border-[#E3E0D7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs sm:text-[13px] font-medium text-[#58635E]">Tentang Anaura</p>
            <h2 className="mt-2 font-display text-[clamp(2rem,3.6vw,3rem)] leading-[1.1] font-semibold tracking-tight text-[#1D2622] text-balance">
              Terapis profesional, siap datang kapan pun Anda butuh istirahat
            </h2>
            <p className="mt-4 text-[15px] leading-[1.7] text-[#4C5651]">
              Anaura Massage Home Spa berfokus menghadirkan pengalaman pijat panggilan yang sopan, rapi, dan higienis langsung di kenyamanan ruang pribadi Anda. Seluruh layanan dapat dinikmati oleh pria maupun wanita selama 24 jam penuh.
            </p>
            <p className="mt-3 text-[15px] leading-[1.7] text-[#4C5651]">
              Untuk informasi ketersediaan terapis dan rincian layanan, silakan langsung menghubungi admin kami melalui WhatsApp resmi.
            </p>

            <div className="mt-7">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-5 py-3 min-h-[48px] rounded-xl bg-[#16231F] hover:bg-[#1F5C4A] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1F5C4A]"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>Chat WhatsApp {WHATSAPP_DISPLAY_NUMBER}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-0 divide-y divide-[#D9D5CA] border-y border-[#D9D5CA]">
            {BOOKING_STEPS.map((item) => (
              <div key={item.step} className="py-6 sm:py-7 flex gap-5 sm:gap-7 items-start">
                <span className="font-display text-3xl sm:text-4xl font-semibold text-[#1F5C4A] leading-none shrink-0 tabular-nums w-10">
                  {item.step}
                </span>
                <div>
                  <h3 className="font-sans text-base sm:text-lg font-semibold text-[#1D2622]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[14px] sm:text-[15px] leading-relaxed text-[#4C5651] max-w-xl">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
