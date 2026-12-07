/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useState } from 'react';
import { About } from './components/About';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MascotGallery } from './components/MascotGallery';
import { Services } from './components/Services';
import { MascotPreviewSlot, ServiceItem } from './data/siteContent';

export default function App() {
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);
  const [selectedEventType, setSelectedEventType] = useState<string>('');
  const [selectedServiceName, setSelectedServiceName] = useState<string>('');
  const [selectedMascotName, setSelectedMascotName] = useState<string>('');

  const scrollToSection = useCallback((href: string) => {
    const targetId = href.replace(/^#/, '');
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleEnquireForService = useCallback(
    (serviceTitle: string) => {
      setSelectedEventType(serviceTitle);
      setSelectedServiceName(serviceTitle);
      setActiveService(null);
      scrollToSection('#contact');
    },
    [scrollToSection]
  );

  const handleEnquireForMascot = useCallback(
    (mascot: MascotPreviewSlot) => {
      setSelectedMascotName(mascot.name);
      if (!selectedEventType && mascot.suitableEvents.length > 0) {
        setSelectedEventType(mascot.suitableEvents[0]);
      }
      scrollToSection('#contact');
    },
    [scrollToSection, selectedEventType]
  );

  const handleSelectServiceFromFooter = useCallback(
    (service: ServiceItem) => {
      scrollToSection('#services');
      setActiveService(service);
    },
    [scrollToSection]
  );

  const handleClearSelections = useCallback(() => {
    setSelectedServiceName('');
    setSelectedMascotName('');
  }, []);

  return (
    <div className="min-h-screen bg-white text-[#1E1033]">
      <Header onNavigate={scrollToSection} />

      <main>
        <Hero onNavigate={scrollToSection} />
        <Services
          activeService={activeService}
          onSelectService={setActiveService}
          onEnquireForService={handleEnquireForService}
        />
        <About />
        <MascotGallery onEnquireForMascot={handleEnquireForMascot} />
        <ContactSection
          selectedEventType={selectedEventType}
          selectedService={selectedServiceName}
          selectedMascot={selectedMascotName}
          onClearExternalSelections={handleClearSelections}
        />
      </main>

      <Footer
        onNavigate={scrollToSection}
        onSelectServiceFromFooter={handleSelectServiceFromFooter}
      />
    </div>
  );
}
