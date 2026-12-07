import { useEffect } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import { SERVICES, ServiceItem } from '../data/siteContent';
import { ServiceArtwork } from './ServiceArtwork';

interface ServicesProps {
  activeService: ServiceItem | null;
  onSelectService: (service: ServiceItem | null) => void;
  onEnquireForService: (serviceTitle: string) => void;
}

export function Services({
  activeService,
  onSelectService,
  onEnquireForService,
}: ServicesProps) {
  useEffect(() => {
    if (!activeService) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onSelectService(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeService, onSelectService]);

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#EA580C]">Our Services</p>
          <h2
            id="services-heading"
            className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#2E1065] [text-wrap:balance] sm:text-4xl"
          >
            Mascot entertainment for every celebration.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#4A3A63]">
            From lively kids’ birthday parties to grand public launches, our character performances adapt smoothly to your gathering and audience.
          </p>
        </div>

        {/* 6 Service Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col rounded-2xl border border-[#2E1065]/10 bg-white p-5 transition-all duration-200 hover:-translate-y-1 hover:border-[#EA580C]/35 hover:shadow-lg hover:shadow-[#2E1065]/8"
            >
              <ServiceArtwork artworkKey={service.artworkKey} title={service.title} />

              <div className="mt-5 flex flex-1 flex-col">
                <p className="text-xs font-medium text-[#6B5A87]">
                  <span>{service.number}</span>
                  <span aria-hidden="true" className="mx-1.5 text-[#2E1065]/30">
                    ·
                  </span>
                  <span>{service.category}</span>
                </p>

                <h3 className="mt-2 font-display text-xl font-bold leading-snug text-[#2E1065]">
                  {service.title}
                </h3>

                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#4A3A63]">
                  {service.shortDescription}
                </p>

                <div className="mt-5 border-t border-[#2E1065]/8 pt-4">
                  <button
                    type="button"
                    onClick={() => onSelectService(service)}
                    className="inline-flex min-h-10 items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-[#EA580C] transition-colors duration-150 hover:text-[#2E1065] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EA580C]"
                  >
                    <span>Know More</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Accessible Service Detail Modal */}
      {activeService && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E0B3B]/65 p-4 backdrop-blur-xs"
          onClick={() => onSelectService(null)}
        >
          <div
            className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#EA580C]">
                  <span>{activeService.number}</span>
                  <span aria-hidden="true" className="mx-1.5 text-[#2E1065]/30">
                    ·
                  </span>
                  <span>{activeService.category}</span>
                </p>
                <h3
                  id="service-modal-title"
                  className="mt-1 font-display text-2xl font-extrabold text-[#2E1065]"
                >
                  {activeService.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => onSelectService(null)}
                aria-label="Close service details"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#2E1065]/15 text-[#2E1065] transition-colors duration-150 hover:bg-[#FAF8FF]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5">
              <ServiceArtwork
                artworkKey={activeService.artworkKey}
                title={activeService.title}
              />
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#4A3A63] sm:text-base">
              {activeService.details}
            </p>

            <ul className="mt-5 space-y-2.5 border-t border-[#2E1065]/10 pt-5">
              {activeService.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-2.5 text-sm text-[#2E1065]"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#EA580C]"
                    aria-hidden="true"
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => onSelectService(null)}
                className="min-h-11 rounded-xl border border-[#2E1065]/20 px-5 py-2.5 text-sm font-semibold text-[#2E1065] transition-colors duration-150 hover:bg-[#FAF8FF]"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => onEnquireForService(activeService.title)}
                className="min-h-11 rounded-xl bg-[#EA580C] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#C2410C]"
              >
                Plan This Event
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
