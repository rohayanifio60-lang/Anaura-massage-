import { useEffect, useState } from 'react';
import { SPA_SERVICES, type SpaService } from './data/services';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { AboutSection } from './components/AboutSection';
import { ReservationSection } from './components/ReservationSection';
import { Footer } from './components/Footer';
import { AndroidBottomNav } from './components/AndroidBottomNav';
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton';
import { ServiceModal } from './components/ServiceModal';

const SECTION_IDS = ['beranda', 'layanan', 'tentang', 'reservasi'];

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('beranda');
  const [selectedService, setSelectedService] = useState<SpaService | null>(null);
  const [reservationService, setReservationService] = useState<string>(SPA_SERVICES[0].name);

  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (sections.length === 0 || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.15, 0.35, 0.6],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleBookService = (serviceName: string) => {
    setReservationService(serviceName);
    handleNavigate('reservasi');
  };

  return (
    <div className="min-h-screen bg-[#F7F6F2] text-[#1D2622] flex flex-col">
      <Header activeSection={activeSection} onNavigate={handleNavigate} />

      <main className="flex-1">
        <HeroSection onExploreServices={() => handleNavigate('layanan')} />
        <ServicesSection
          onSelectService={setSelectedService}
          onBookService={handleBookService}
        />
        <AboutSection />
        <ReservationSection
          selectedServiceName={reservationService}
          onServiceChange={setReservationService}
        />
      </main>

      <Footer onNavigate={handleNavigate} />

      <FloatingWhatsAppButton />
      <AndroidBottomNav activeSection={activeSection} onNavigate={handleNavigate} />

      <ServiceModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onFillReservation={handleBookService}
      />
    </div>
  );
}
