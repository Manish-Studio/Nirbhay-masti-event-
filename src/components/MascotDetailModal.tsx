import { useEffect } from 'react';
import { Check, X } from 'lucide-react';
import { MascotPreviewSlot } from '../data/siteContent';
import { MascotArtwork } from './MascotArtwork';

interface MascotDetailModalProps {
  mascot: MascotPreviewSlot | null;
  prefersReducedMotion?: boolean;
  onClose: () => void;
  onPlanEvent: () => void;
}

export function MascotDetailModal({
  mascot,
  prefersReducedMotion = false,
  onClose,
  onPlanEvent,
}: MascotDetailModalProps) {
  useEffect(() => {
    if (!mascot) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mascot, onClose]);

  if (!mascot) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="mascot-detail-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E0B3B]/70 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#EA580C]">
              <span>{mascot.slotCode}</span>
              <span aria-hidden="true" className="mx-1.5 text-[#2E1065]/30">
                ·
              </span>
              <span>{mascot.characterType}</span>
            </p>
            <h3
              id="mascot-detail-title"
              className="mt-1 font-display text-2xl font-extrabold text-[#2E1065]"
            >
              {mascot.name}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close mascot details"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#2E1065]/15 text-[#2E1065] transition-colors duration-150 hover:bg-[#FAF8FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Mascot Preview Visual */}
        <div className="mt-5">
          <MascotArtwork
            slot={mascot}
            size="modal"
            isDancing={!prefersReducedMotion}
            priority
            isActive
          />
        </div>

        {/* Character Description */}
        <p className="mt-5 text-sm leading-relaxed text-[#4A3A63] sm:text-base">
          {mascot.summary}
        </p>

        {/* Suitable Event Types */}
        <div className="mt-5 border-t border-[#2E1065]/10 pt-5">
          <h4 className="font-display text-sm font-bold text-[#2E1065]">
            Suitable Event Types
          </h4>
          <ul className="mt-3 space-y-2">
            {mascot.suitableEvents.map((eventType) => (
              <li
                key={eventType}
                className="flex items-start gap-2.5 text-sm text-[#3B265C]"
              >
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#EA580C]"
                  aria-hidden="true"
                />
                <span>{eventType}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Actions */}
        <div className="mt-7 flex flex-wrap items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="min-h-11 rounded-xl border border-[#2E1065]/20 px-5 py-2.5 text-sm font-semibold text-[#2E1065] transition-colors duration-150 hover:bg-[#FAF8FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C]"
          >
            Close
          </button>
          <button
            type="button"
            onClick={onPlanEvent}
            className="min-h-11 rounded-xl bg-[#EA580C] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#C2410C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E1065]"
          >
            Plan Event Enquiry
          </button>
        </div>
      </div>
    </div>
  );
}
