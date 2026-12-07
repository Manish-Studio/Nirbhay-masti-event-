import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Eye, Pause, Play } from 'lucide-react';
import { MASCOT_GALLERY_SLOTS, MascotPreviewSlot } from '../data/siteContent';
import { MascotArtwork } from './MascotArtwork';
import { MascotDetailModal } from './MascotDetailModal';

const AUTO_ROTATE_INTERVAL_MS = 5000;
const DRAG_SWIPE_THRESHOLD_PX = 45;
const CLICK_TOLERANCE_PX = 8;

function getShortestDelta(index: number, activeIndex: number, total: number): number {
  let delta = index - activeIndex;
  const half = total / 2;
  if (delta > half) delta -= total;
  if (delta < -half) delta += total;
  return delta;
}

interface MascotGalleryProps {
  onEnquireForMascot?: (mascot: MascotPreviewSlot) => void;
}

export function MascotGallery({ onEnquireForMascot }: MascotGalleryProps) {
  const total = MASCOT_GALLERY_SLOTS.length;
  const stageRef = useRef<HTMLDivElement | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [selectedMascot, setSelectedMascot] = useState<MascotPreviewSlot | null>(null);
  const [stageWidth, setStageWidth] = useState(960);

  // Pointer drag / swipe state
  const [isDragging, setIsDragging] = useState(false);
  const [dragDeltaPx, setDragDeltaPx] = useState(0);
  const pointerStartXRef = useRef<number | null>(null);
  const activePointerIdRef = useRef<number | null>(null);
  const didDragMoveRef = useRef(false);

  // Respect prefers-reduced-motion accessibility preference
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const applyPreference = (matches: boolean) => {
      setPrefersReducedMotion(matches);
      if (matches) {
        setIsPlaying(false);
      }
    };

    applyPreference(mediaQuery.matches);

    const listener = (event: MediaQueryListEvent) => applyPreference(event.matches);
    mediaQuery.addEventListener('change', listener);
    return () => mediaQuery.removeEventListener('change', listener);
  }, []);

  // Measure carousel stage width responsively for mobile, tablet, and desktop 3D geometry
  useEffect(() => {
    const element = stageRef.current;
    if (!element) return;

    const updateWidth = () => {
      setStageWidth(element.clientWidth || 960);
    };

    updateWidth();

    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', updateWidth);
      return () => window.removeEventListener('resize', updateWidth);
    }

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        if (entry.contentRect.width > 0) {
          setStageWidth(entry.contentRect.width);
        }
      }
    });

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const goToNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goToPrevious = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goToIndex = useCallback(
    (index: number) => {
      setActiveIndex(((index % total) + total) % total);
    },
    [total]
  );

  // 5-second automatic rotation (pauses when user pauses, drags, or views a mascot detail popup)
  useEffect(() => {
    if (!isPlaying || isDragging || selectedMascot) return;

    const timerId = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, AUTO_ROTATE_INTERVAL_MS);

    return () => window.clearInterval(timerId);
  }, [isPlaying, isDragging, selectedMascot, activeIndex, total]);

  // Keyboard Left / Right arrow navigation when carousel region is focused
  const handleCarouselKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (selectedMascot) return;

    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goToPrevious();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      goToNext();
    }
  };

  // Unified mouse drag & mobile touch swipe handlers
  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;

    // Do not hijack clicks on interactive buttons inside cards
    const target = event.target as HTMLElement | null;
    if (target?.closest('button, a')) return;

    pointerStartXRef.current = event.clientX;
    activePointerIdRef.current = event.pointerId;
    didDragMoveRef.current = false;
    setDragDeltaPx(0);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (pointerStartXRef.current === null) return;
    if (activePointerIdRef.current !== event.pointerId) return;

    const deltaX = event.clientX - pointerStartXRef.current;
    if (!didDragMoveRef.current && Math.abs(deltaX) > CLICK_TOLERANCE_PX) {
      didDragMoveRef.current = true;
      setIsDragging(true);
      if (!event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.setPointerCapture(event.pointerId);
      }
    }

    if (didDragMoveRef.current) {
      setDragDeltaPx(deltaX);
    }
  };

  const finishPointerDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    if (activePointerIdRef.current !== event.pointerId) return;

    const deltaX = dragDeltaPx;
    const wasDragging = didDragMoveRef.current;

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    pointerStartXRef.current = null;
    activePointerIdRef.current = null;
    setIsDragging(false);
    setDragDeltaPx(0);

    if (wasDragging) {
      if (deltaX <= -DRAG_SWIPE_THRESHOLD_PX) {
        goToNext();
      } else if (deltaX >= DRAG_SWIPE_THRESHOLD_PX) {
        goToPrevious();
      }
      // Reset drag flag on next tick so trailing click event is ignored after a drag
      window.setTimeout(() => {
        didDragMoveRef.current = false;
      }, 0);
    }
  };

  const handleCardSelect = (index: number, mascot: MascotPreviewSlot) => {
    if (didDragMoveRef.current) return;
    if (index === activeIndex) {
      setSelectedMascot(mascot);
    } else {
      goToIndex(index);
    }
  };

  const handlePlanEventFromModal = () => {
    const chosenMascot = selectedMascot;
    setSelectedMascot(null);

    if (chosenMascot && onEnquireForMascot) {
      onEnquireForMascot(chosenMascot);
      return;
    }

    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  // Responsive 3D circular geometry tuned for mobile, tablet, and desktop
  const isMobile = stageWidth < 640;
  const isTablet = stageWidth >= 640 && stageWidth < 1024;
  const cardWidth = isMobile ? 228 : isTablet ? 260 : 284;
  const radiusX = isMobile
    ? Math.min(stageWidth * 0.36, 148)
    : isTablet
      ? Math.min(stageWidth * 0.36, 250)
      : Math.min(stageWidth * 0.37, 365);
  const radiusZ = isMobile ? 140 : isTablet ? 200 : 250;

  // Convert live drag distance into fractional angular step around the circle
  const dragStepOffset =
    isDragging && !prefersReducedMotion
      ? Math.max(-1.15, Math.min(1.15, dragDeltaPx / Math.max(radiusX * 1.05, 130)))
      : 0;

  const activeMascot = MASCOT_GALLERY_SLOTS[activeIndex];

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="overflow-x-clip bg-[#FAF8FF] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#EA580C]">
              Interactive 3D Mascot Showcase
            </p>
            <h2
              id="gallery-heading"
              className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#2E1065] [text-wrap:balance] sm:text-4xl"
            >
              Meet our mascot character lineup.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#4A3A63]">
              Explore our six animal and cartoon mascot positions in 3D. Temporary character illustrations are displayed until real costume photographs are added.
            </p>
          </div>

          <p className="text-sm font-medium text-[#5B21B6]">
            Drag, swipe, or use arrow keys to rotate
          </p>
        </div>

        {/* 3D Circular Carousel Region */}
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="3D Mascot Character Showcase"
          tabIndex={0}
          onKeyDown={handleCarouselKeyDown}
          className="mt-10 rounded-3xl border border-[#2E1065]/12 bg-gradient-to-b from-[#2E1065] via-[#260D54] to-[#1E0B3B] p-5 text-white shadow-xl shadow-[#2E1065]/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EA580C] sm:p-8"
        >
          {/* Top Stage Bar: Counter & Pause/Play Control */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs font-medium tracking-[0.01em] text-[#FDE68A] sm:text-sm">
              <span className="font-semibold tabular-nums text-white">
                {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
              </span>
              <span aria-hidden="true" className="text-white/35">
                ·
              </span>
              <span>{activeMascot.characterType}</span>
              <span aria-hidden="true" className="hidden text-white/35 sm:inline">
                ·
              </span>
              <span className="hidden text-white/80 sm:inline">
                {isPlaying ? 'Auto-rotating every 5s' : 'Auto-rotation paused'}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              aria-pressed={!isPlaying}
              aria-label={isPlaying ? 'Pause automatic rotation' : 'Play automatic rotation'}
              className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap shrink-0 rounded-xl border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold tracking-[0.01em] text-white transition-colors duration-150 hover:bg-white/18 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15] sm:text-sm"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-4 w-4 text-[#FACC15]" aria-hidden="true" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="h-4 w-4 text-[#FACC15]" aria-hidden="true" />
                  <span>Play</span>
                </>
              )}
            </button>
          </div>

          {/* 3D Circular Stage Viewport */}
          <div
            ref={stageRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={finishPointerDrag}
            onPointerCancel={finishPointerDrag}
            style={{
              perspective: '1200px',
              touchAction: 'pan-y',
            }}
            className={`relative mt-4 flex h-[455px] w-full select-none items-center justify-center sm:h-[490px] lg:h-[525px] ${
              isDragging ? 'cursor-grabbing' : 'cursor-grab'
            }`}
          >
            {/* Glowing 3D Circular Runway Floor */}
            <svg
              viewBox="0 0 800 220"
              aria-hidden="true"
              className="pointer-events-none absolute bottom-2 left-1/2 w-full max-w-4xl -translate-x-1/2 opacity-90"
            >
              <defs>
                <radialGradient id="runway-floor-glow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FACC15" stopOpacity="0.30" />
                  <stop offset="55%" stopColor="#F97316" stopOpacity="0.12" />
                  <stop offset="100%" stopColor="#1E0B3B" stopOpacity="0" />
                </radialGradient>
              </defs>
              <ellipse cx="400" cy="128" rx="360" ry="72" fill="url(#runway-floor-glow)" />
              <ellipse
                cx="400"
                cy="128"
                rx="320"
                ry="54"
                fill="none"
                stroke="#FACC15"
                strokeOpacity="0.28"
                strokeWidth="2"
              />
              <ellipse
                cx="400"
                cy="128"
                rx="225"
                ry="34"
                fill="none"
                stroke="#F97316"
                strokeOpacity="0.34"
                strokeWidth="1.5"
                strokeDasharray="8 8"
              />
            </svg>

            {/* Six Mascot Positions Arranged in 3D Circular Depth */}
            <div
              className="relative h-full w-full"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {MASCOT_GALLERY_SLOTS.map((slot, index) => {
                const baseDelta = getShortestDelta(index, activeIndex, total);
                const effectiveDelta = baseDelta + dragStepOffset;
                const theta = (effectiveDelta * Math.PI * 2) / total;

                const depth = (Math.cos(theta) + 1) / 2; // 1 = front center, 0 = back center
                const translateX = Math.sin(theta) * radiusX;
                const translateZ = (Math.cos(theta) - 1) * radiusZ;
                const translateY = (1 - depth) * 18;
                const rotateY = Math.sin(theta) * -28;
                const scale = 0.64 + depth * 0.36;
                const opacity = 0.28 + depth * 0.72;
                const isActive = index === activeIndex;
                const isBackCard = Math.abs(baseDelta) === total / 2;
                const zIndex = Math.round(depth * 40) + (isActive ? 10 : 0);

                const transformValue = prefersReducedMotion
                  ? `translate3d(${translateX.toFixed(1)}px, ${translateY.toFixed(1)}px, 0px) scale(${scale.toFixed(3)})`
                  : `translate3d(${translateX.toFixed(1)}px, ${translateY.toFixed(1)}px, ${translateZ.toFixed(1)}px) rotateY(${rotateY.toFixed(1)}deg) scale(${scale.toFixed(3)})`;

                const transitionValue = isDragging
                  ? 'none'
                  : prefersReducedMotion
                    ? 'opacity 180ms ease'
                    : 'transform 560ms cubic-bezier(0.22, 1, 0.36, 1), opacity 560ms cubic-bezier(0.22, 1, 0.36, 1)';

                return (
                  <article
                    key={slot.id}
                    aria-hidden={!isActive}
                    onClick={() => handleCardSelect(index, slot)}
                    style={{
                      width: `${cardWidth}px`,
                      transform: `translate(-50%, -50%) ${transformValue}`,
                      opacity,
                      zIndex,
                      transition: transitionValue,
                    }}
                    className={`absolute left-1/2 top-[48%] rounded-3xl border bg-white p-3.5 text-[#1E1033] ${
                      isBackCard ? 'pointer-events-none' : ''
                    } ${
                      isActive
                        ? 'border-[#FACC15] shadow-2xl shadow-[#0E0421]/60'
                        : 'border-white/25 shadow-lg shadow-[#0E0421]/35 hover:border-[#FACC15]/70'
                    }`}
                  >
                    <MascotArtwork
                      slot={slot}
                      size="card"
                      isDancing={isActive && !selectedMascot && !prefersReducedMotion}
                      priority={Math.abs(baseDelta) <= 1}
                      isActive={isActive}
                    />

                    <div className="mt-3.5 px-1 pb-1">
                      <p className="truncate text-xs font-medium text-[#6B5A87]">
                        <span>{slot.characterType}</span>
                        <span aria-hidden="true" className="mx-1.5 text-[#2E1065]/30">
                          ·
                        </span>
                        <span>{slot.idealFor}</span>
                      </p>
                      <h3 className="mt-1 truncate font-display text-lg font-bold text-[#2E1065]">
                        {slot.name}
                      </h3>

                      {isActive && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedMascot(slot);
                          }}
                          className="mt-3 inline-flex min-h-11 w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#EA580C] px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#C2410C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E1065]"
                        >
                          <Eye className="h-4 w-4" aria-hidden="true" />
                          <span>View Mascot</span>
                        </button>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Previous / Next Arrow Controls */}
            <button
              type="button"
              onClick={goToPrevious}
              aria-label="Previous mascot"
              className="absolute left-0 top-1/2 z-50 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-[#1E0B3B]/85 text-white shadow-lg backdrop-blur-xs transition-colors duration-150 hover:border-[#FACC15] hover:bg-[#EA580C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15] sm:left-2 sm:h-12 sm:w-12"
            >
              <ChevronLeft className="h-6 w-6" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={goToNext}
              aria-label="Next mascot"
              className="absolute right-0 top-1/2 z-50 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-[#1E0B3B]/85 text-white shadow-lg backdrop-blur-xs transition-colors duration-150 hover:border-[#FACC15] hover:bg-[#EA580C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15] sm:right-2 sm:h-12 sm:w-12"
            >
              <ChevronRight className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>

          {/* Bottom Controls: Active Summary & 6 Navigation Indicators */}
          <div className="mt-4 flex flex-col items-center justify-between gap-5 border-t border-white/12 pt-5 md:flex-row">
            {/* Live Region announcing active character cleanly */}
            <div aria-live="polite" className="text-center md:text-left">
              <p className="font-display text-lg font-bold tracking-[0.01em] text-white">
                {activeMascot.name}
              </p>
              <p className="mt-0.5 text-xs tracking-[0.01em] text-[#DDD6FE] sm:text-sm">
                <span>{activeMascot.characterType}</span>
                <span aria-hidden="true" className="mx-1.5 text-white/35">
                  ·
                </span>
                <span>{activeMascot.idealFor}</span>
              </p>
            </div>

            {/* Six Navigation Indicators */}
            <div
              role="tablist"
              aria-label="Choose a mascot character"
              className="flex items-center gap-2"
            >
              {MASCOT_GALLERY_SLOTS.map((slot, index) => {
                const isSelected = index === activeIndex;
                return (
                  <button
                    key={slot.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`Show ${slot.name} (${index + 1} of ${total})`}
                    onClick={() => goToIndex(index)}
                    className="group flex h-11 min-w-8 items-center justify-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15]"
                  >
                    <span
                      className={`block h-2.5 rounded-full transition-all duration-200 ${
                        isSelected
                          ? 'w-8 bg-[#FACC15]'
                          : 'w-2.5 bg-white/35 group-hover:bg-white/70'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Mascot Detail Popup */}
      <MascotDetailModal
        mascot={selectedMascot}
        prefersReducedMotion={prefersReducedMotion}
        onClose={() => setSelectedMascot(null)}
        onPlanEvent={handlePlanEventFromModal}
      />
    </section>
  );
}
