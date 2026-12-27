import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SPA_SERVICES, type SpaService } from '../data/services';
import { buildServiceInquiryMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

type FilterCategory = 'Semua' | SpaService['category'];

const FILTER_OPTIONS: FilterCategory[] = ['Semua', 'Relaksasi', 'Perawatan Kulit', 'Terapi Otot'];

interface ServicesSectionProps {
  onSelectService: (service: SpaService) => void;
  onBookService: (serviceName: string) => void;
}

function ServiceImage({ service }: { service: SpaService }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#E5EFEA] to-[#D8E2DC]">
        <span className="font-display text-2xl font-semibold text-[#1F5C4A]">{service.name}</span>
        <span className="mt-1 text-xs text-[#4C5651]">{service.category}</span>
      </div>
    );
  }

  return (
    <img
      src={service.image}
      alt={service.imageAlt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
    />
  );
}

export function ServicesSection({ onSelectService, onBookService }: ServicesSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('Semua');

  const visibleServices =
    activeFilter === 'Semua'
      ? SPA_SERVICES
      : SPA_SERVICES.filter((service) => service.category === activeFilter);

  return (
    <section id="layanan" className="scroll-mt-16 py-14 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-xl">
            <p className="text-xs sm:text-[13px] font-medium text-[#58635E]">Menu Perawatan</p>
            <h2 className="mt-2 font-display text-[clamp(2rem,3.6vw,3rem)] leading-[1.1] font-semibold tracking-tight text-[#1D2622] text-balance">
              Layanan pijat pilihan untuk pemulihan menyeluruh
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#58635E]">
              Pilih perawatan yang Anda butuhkan dan hubungi kami langsung via WhatsApp untuk jadwal serta ketersediaan terapis.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter kategori layanan"
            className="flex items-center justify-between sm:justify-start gap-0.5 sm:gap-1 p-1 bg-[#EFEEE8] rounded-xl w-full sm:w-auto shrink-0"
          >
            {FILTER_OPTIONS.map((category) => {
              const isSelected = activeFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(category)}
                  className={`px-2.5 sm:px-3.5 py-2 min-h-[40px] rounded-lg text-[11px] sm:text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F5C4A] ${
                    isSelected
                      ? 'bg-white text-[#1D2622] shadow-sm'
                      : 'text-[#58635E] hover:text-[#1D2622]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div
          data-testid="services-grid"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 lg:gap-7"
        >
          {visibleServices.map((service, idx) => {
            const isWide = activeFilter === 'Semua' && (idx === 0 || idx === 4);
            const spanClass =
              activeFilter === 'Semua'
                ? isWide
                  ? 'lg:col-span-3'
                  : idx === 1
                    ? 'lg:col-span-3'
                    : 'lg:col-span-3'
                : 'lg:col-span-3';

            const directServiceUrl = buildWhatsAppUrl(buildServiceInquiryMessage(service.name));

            return (
              <article
                key={service.id}
                className={`group flex flex-col bg-white rounded-2xl overflow-hidden border border-[#E3E0D7] transition-shadow duration-200 hover:shadow-[0_12px_32px_rgba(22,35,31,0.06)] ${
                  activeFilter === 'Semua' && idx === 4
                    ? 'md:col-span-2 lg:col-span-6 lg:grid lg:grid-cols-12'
                    : spanClass
                }`}
              >
                <button
                  type="button"
                  onClick={() => onSelectService(service)}
                  aria-label={`Lihat detail layanan ${service.name}`}
                  className={`relative block overflow-hidden bg-[#E5EFEA] cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1F5C4A] ${
                    activeFilter === 'Semua' && idx === 4
                      ? 'aspect-[4/3] lg:aspect-auto lg:col-span-7 lg:min-h-[340px]'
                      : 'aspect-[4/3] w-full'
                  }`}
                >
                  <ServiceImage service={service} />
                </button>

                <div
                  className={`flex flex-col flex-1 p-5 sm:p-6 ${
                    activeFilter === 'Semua' && idx === 4 ? 'lg:col-span-5 lg:p-8 lg:justify-center' : ''
                  }`}
                >
                  <p className="text-xs font-medium text-[#58635E]">
                    <span>{service.index}</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                    <span>{service.category}</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                    <span>24 Jam</span>
                  </p>

                  <h3 className="mt-2 font-display text-2xl sm:text-[28px] leading-tight font-semibold text-[#1D2622]">
                    {service.index}. {service.name}
                  </h3>

                  <p className="mt-2.5 text-[14px] sm:text-[15px] leading-relaxed text-[#4C5651]">
                    {service.shortSummary}
                  </p>

                  <div className="mt-6 pt-4 border-t border-[#ECEAE3] flex flex-wrap items-center justify-between gap-3">
                    <a
                      href={directServiceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl bg-[#1F5C4A] hover:bg-[#174638] text-white text-xs sm:text-[13px] font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1F5C4A]"
                    >
                      <WhatsAppIcon className="w-4 h-4 shrink-0" />
                      <span>Pesan via WhatsApp</span>
                    </a>

                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => onBookService(service.name)}
                        className="text-xs sm:text-[13px] font-medium text-[#58635E] hover:text-[#1D2622] min-h-[40px] px-1 cursor-pointer transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F5C4A] rounded"
                      >
                        Atur Jadwal
                      </button>
                      <button
                        type="button"
                        onClick={() => onSelectService(service)}
                        aria-label={`Detail ${service.name}`}
                        className="inline-flex items-center gap-1 text-xs sm:text-[13px] font-medium text-[#1F5C4A] hover:text-[#174638] min-h-[40px] px-1 cursor-pointer transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F5C4A] rounded"
                      >
                        <span>Detail</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
