import { useEffect, useRef, useState } from 'react';
import { MascotIllustrationKey, MascotPreviewSlot } from '../data/siteContent';

interface MascotArtworkProps {
  slot: MascotPreviewSlot;
  size?: 'card' | 'modal';
  isDancing?: boolean;
  /** True for visible/adjacent carousel cards and modal previews to load eagerly. */
  priority?: boolean;
  /** True for the currently highlighted character to prioritize image decoding/fetching. */
  isActive?: boolean;
}

type ImageLoadStatus = 'idle' | 'loading' | 'loaded' | 'error';

function resolveImageFit(slot: MascotPreviewSlot, src?: string): 'contain' | 'cover' {
  if (slot.imageFit === 'contain' || slot.imageFit === 'cover') {
    return slot.imageFit;
  }

  if (!src) return 'contain';

  const cleanPath = src.split(/[?#]/)[0].toLowerCase();
  if (cleanPath.endsWith('.png')) {
    return 'contain';
  }

  return 'cover';
}

function CharacterSvg({ illustrationKey }: { illustrationKey: MascotIllustrationKey }) {
  switch (illustrationKey) {
    case 'lion':
      return (
        <svg viewBox="0 0 220 240" className="h-full w-full overflow-visible" aria-hidden="true">
          {/* Feet anchored at base with small alternating steps */}
          <g className="mascot-foot-left">
            <ellipse cx="88" cy="224" rx="18" ry="10" fill="#EA580C" stroke="#78350F" strokeWidth="2.5" />
          </g>
          <g className="mascot-foot-right">
            <ellipse cx="132" cy="224" rx="18" ry="10" fill="#EA580C" stroke="#78350F" strokeWidth="2.5" />
          </g>

          {/* Upper body bouncing and swaying gently */}
          <g className="mascot-body">
            {/* Alternating arms */}
            <g className="mascot-arm-left">
              <ellipse cx="62" cy="176" rx="14" ry="22" transform="rotate(24 62 176)" fill="#F59E0B" stroke="#78350F" strokeWidth="3" />
            </g>
            <g className="mascot-arm-right">
              <ellipse cx="158" cy="176" rx="14" ry="22" transform="rotate(-24 158 176)" fill="#F59E0B" stroke="#78350F" strokeWidth="3" />
            </g>

            {/* Mascot plush torso */}
            <ellipse cx="110" cy="186" rx="44" ry="42" fill="#F59E0B" stroke="#78350F" strokeWidth="3" />
            <ellipse cx="110" cy="190" rx="25" ry="26" fill="#FEF3C7" />

            {/* Festive bow tie */}
            <polygon points="110,147 93,139 93,155" fill="#4C1D95" />
            <polygon points="110,147 127,139 127,155" fill="#4C1D95" />
            <circle cx="110" cy="147" r="5" fill="#FACC15" />

            {/* Expressive head group */}
            <g className="mascot-head">
              {/* Fluffy lion mane petals */}
              <circle cx="110" cy="96" r="56" fill="#EA580C" stroke="#7C2D12" strokeWidth="3" strokeDasharray="16 6" />
              <circle cx="110" cy="96" r="49" fill="#EA580C" />
              {/* Ears */}
              <circle cx="72" cy="58" r="14" fill="#F59E0B" stroke="#78350F" strokeWidth="3" />
              <circle cx="72" cy="58" r="7" fill="#FDE68A" />
              <circle cx="148" cy="58" r="14" fill="#F59E0B" stroke="#78350F" strokeWidth="3" />
              <circle cx="148" cy="58" r="7" fill="#FDE68A" />
              {/* Lion face */}
              <circle cx="110" cy="98" r="39" fill="#FACC15" stroke="#78350F" strokeWidth="3" />
              {/* Eyes & cheerful expression */}
              <circle cx="95" cy="91" r="5.5" fill="#1E0B3B" />
              <circle cx="97" cy="89" r="2" fill="#FFFFFF" />
              <circle cx="125" cy="91" r="5.5" fill="#1E0B3B" />
              <circle cx="127" cy="89" r="2" fill="#FFFFFF" />
              <ellipse cx="83" cy="105" rx="6" ry="3.5" fill="#FB923C" fillOpacity="0.6" />
              <ellipse cx="137" cy="105" rx="6" ry="3.5" fill="#FB923C" fillOpacity="0.6" />
              {/* Snout */}
              <ellipse cx="110" cy="111" rx="16" ry="12" fill="#FEF9C3" />
              <polygon points="110,104 103,110 117,110" fill="#7C2D12" />
              <path d="M100 116 Q110 125 120 116" fill="none" stroke="#7C2D12" strokeWidth="2.8" strokeLinecap="round" />
            </g>
          </g>
        </svg>
      );

    case 'panda':
      return (
        <svg viewBox="0 0 220 240" className="h-full w-full overflow-visible" aria-hidden="true">
          {/* Plush feet */}
          <g className="mascot-foot-left">
            <ellipse cx="88" cy="222" rx="19" ry="11" fill="#1E0B3B" />
            <circle cx="88" cy="222" r="5" fill="#F97316" fillOpacity="0.7" />
          </g>
          <g className="mascot-foot-right">
            <ellipse cx="132" cy="222" rx="19" ry="11" fill="#1E0B3B" />
            <circle cx="132" cy="222" r="5" fill="#F97316" fillOpacity="0.7" />
          </g>

          <g className="mascot-body">
            {/* Arms */}
            <g className="mascot-arm-left">
              <ellipse cx="61" cy="174" rx="14" ry="23" transform="rotate(26 61 174)" fill="#1E0B3B" />
            </g>
            <g className="mascot-arm-right">
              <ellipse cx="159" cy="174" rx="14" ry="23" transform="rotate(-26 159 174)" fill="#1E0B3B" />
            </g>

            {/* Mascot plush torso */}
            <ellipse cx="110" cy="184" rx="46" ry="42" fill="#FFFFFF" stroke="#1E0B3B" strokeWidth="3" />
            <path d="M68 164 Q110 176 152 164 Q148 150 110 148 Q72 150 68 164 Z" fill="#1E0B3B" />
            {/* Yellow star badge on chest */}
            <polygon points="110,174 114,183 124,183 116,189 119,199 110,193 101,199 104,189 96,183 106,183" fill="#FACC15" />

            {/* Head & party hat */}
            <g className="mascot-head">
              <circle cx="72" cy="60" r="16" fill="#1E0B3B" />
              <circle cx="148" cy="60" r="16" fill="#1E0B3B" />
              <polygon points="110,20 92,58 128,58" fill="#F97316" stroke="#FACC15" strokeWidth="2.5" strokeLinejoin="round" />
              <circle cx="110" cy="19" r="6" fill="#FACC15" />
              <ellipse cx="110" cy="100" rx="44" ry="40" fill="#FFFFFF" stroke="#1E0B3B" strokeWidth="3" />
              <ellipse cx="92" cy="96" rx="12" ry="15" transform="rotate(-14 92 96)" fill="#1E0B3B" />
              <ellipse cx="128" cy="96" rx="12" ry="15" transform="rotate(14 128 96)" fill="#1E0B3B" />
              <circle cx="94" cy="93" r="4" fill="#FFFFFF" />
              <circle cx="126" cy="93" r="4" fill="#FFFFFF" />
              <ellipse cx="78" cy="112" rx="6" ry="3.5" fill="#F97316" fillOpacity="0.55" />
              <ellipse cx="142" cy="112" rx="6" ry="3.5" fill="#F97316" fillOpacity="0.55" />
              <ellipse cx="110" cy="108" rx="6.5" ry="4.5" fill="#1E0B3B" />
              <path d="M99 117 Q110 126 121 117" fill="none" stroke="#1E0B3B" strokeWidth="2.8" strokeLinecap="round" />
            </g>
          </g>
        </svg>
      );

    case 'teddy':
      return (
        <svg viewBox="0 0 220 240" className="h-full w-full overflow-visible" aria-hidden="true">
          {/* Feet */}
          <g className="mascot-foot-left">
            <ellipse cx="88" cy="222" rx="18" ry="11" fill="#92400E" stroke="#581C87" strokeWidth="2.5" />
          </g>
          <g className="mascot-foot-right">
            <ellipse cx="132" cy="222" rx="18" ry="11" fill="#92400E" stroke="#581C87" strokeWidth="2.5" />
          </g>

          <g className="mascot-body">
            {/* Arms */}
            <g className="mascot-arm-left">
              <ellipse cx="62" cy="176" rx="14" ry="22" transform="rotate(24 62 176)" fill="#B45309" stroke="#581C87" strokeWidth="3" />
            </g>
            <g className="mascot-arm-right">
              <ellipse cx="158" cy="176" rx="14" ry="22" transform="rotate(-24 158 176)" fill="#B45309" stroke="#581C87" strokeWidth="3" />
            </g>

            {/* Teddy torso */}
            <ellipse cx="110" cy="184" rx="45" ry="42" fill="#B45309" stroke="#581C87" strokeWidth="3" />
            <ellipse cx="110" cy="188" rx="26" ry="27" fill="#FDE68A" />

            {/* Festive orange bowtie */}
            <polygon points="110,145 90,136 90,154" fill="#EA580C" stroke="#FFFFFF" strokeWidth="1.5" />
            <polygon points="110,145 130,136 130,154" fill="#EA580C" stroke="#FFFFFF" strokeWidth="1.5" />
            <circle cx="110" cy="145" r="5.5" fill="#FACC15" />

            {/* Head */}
            <g className="mascot-head">
              <circle cx="72" cy="60" r="16" fill="#B45309" stroke="#581C87" strokeWidth="3" />
              <circle cx="72" cy="60" r="8" fill="#FDE68A" />
              <circle cx="148" cy="60" r="16" fill="#B45309" stroke="#581C87" strokeWidth="3" />
              <circle cx="148" cy="60" r="8" fill="#FDE68A" />
              <circle cx="110" cy="98" r="42" fill="#D97706" stroke="#581C87" strokeWidth="3" />
              <circle cx="94" cy="90" r="5.5" fill="#1E0B3B" />
              <circle cx="96" cy="88" r="2" fill="#FFFFFF" />
              <circle cx="126" cy="90" r="5.5" fill="#1E0B3B" />
              <circle cx="128" cy="88" r="2" fill="#FFFFFF" />
              <ellipse cx="110" cy="112" rx="18" ry="14" fill="#FEF3C7" />
              <ellipse cx="110" cy="106" rx="7" ry="5" fill="#4C1D95" />
              <path d="M99 116 Q110 126 121 116" fill="none" stroke="#4C1D95" strokeWidth="2.8" strokeLinecap="round" />
            </g>
          </g>
        </svg>
      );

    case 'hero':
      return (
        <svg viewBox="0 0 220 240" className="h-full w-full overflow-visible" aria-hidden="true">
          {/* Mascot boots */}
          <g className="mascot-foot-left">
            <ellipse cx="90" cy="222" rx="17" ry="10" fill="#F97316" stroke="#FFFFFF" strokeWidth="2" />
          </g>
          <g className="mascot-foot-right">
            <ellipse cx="130" cy="222" rx="17" ry="10" fill="#F97316" stroke="#FFFFFF" strokeWidth="2" />
          </g>

          <g className="mascot-body">
            {/* Playful mascot cape */}
            <path d="M68 144 L44 218 Q110 232 176 218 L152 144 Z" fill="#EA580C" stroke="#FACC15" strokeWidth="2.5" />

            {/* Arms */}
            <g className="mascot-arm-left">
              <ellipse cx="58" cy="168" rx="13" ry="22" transform="rotate(28 58 168)" fill="#FACC15" stroke="#1E0B3B" strokeWidth="2.5" />
            </g>
            <g className="mascot-arm-right">
              <ellipse cx="162" cy="168" rx="13" ry="22" transform="rotate(-28 162 168)" fill="#FACC15" stroke="#1E0B3B" strokeWidth="2.5" />
            </g>

            {/* Mascot cartoon suit body */}
            <rect x="72" y="142" width="76" height="72" rx="30" fill="#4C1D95" stroke="#FFFFFF" strokeWidth="3" />
            <rect x="74" y="188" width="72" height="11" rx="5" fill="#FACC15" />
            <polygon points="110,152 114,162 125,162 116,168 119,179 110,172 101,179 104,168 95,162 106,162" fill="#FACC15" />

            {/* Oversized cartoon mascot head */}
            <g className="mascot-head">
              <circle cx="110" cy="92" r="44" fill="#FDE68A" stroke="#1E0B3B" strokeWidth="3" />
              <path d="M68 84 C70 46 150 46 152 84 Z" fill="#5B21B6" stroke="#FACC15" strokeWidth="2.5" />
              <polygon points="110,30 100,56 120,56" fill="#FACC15" />
              <rect x="78" y="80" width="64" height="22" rx="11" fill="#EA580C" />
              <circle cx="95" cy="91" r="6" fill="#FFFFFF" />
              <circle cx="96" cy="91" r="3" fill="#1E0B3B" />
              <circle cx="125" cy="91" r="6" fill="#FFFFFF" />
              <circle cx="124" cy="91" r="3" fill="#1E0B3B" />
              <path d="M94 112 Q110 126 126 112" fill="none" stroke="#1E0B3B" strokeWidth="3.2" strokeLinecap="round" />
            </g>
          </g>
        </svg>
      );

    case 'elephant':
      return (
        <svg viewBox="0 0 220 240" className="h-full w-full overflow-visible" aria-hidden="true">
          {/* Feet */}
          <g className="mascot-foot-left">
            <ellipse cx="88" cy="223" rx="18" ry="10" fill="#6D28D9" stroke="#2E1065" strokeWidth="2.5" />
          </g>
          <g className="mascot-foot-right">
            <ellipse cx="132" cy="223" rx="18" ry="10" fill="#6D28D9" stroke="#2E1065" strokeWidth="2.5" />
          </g>

          <g className="mascot-body">
            {/* Arms */}
            <g className="mascot-arm-left">
              <ellipse cx="62" cy="176" rx="13" ry="21" transform="rotate(22 62 176)" fill="#8B5CF6" stroke="#2E1065" strokeWidth="3" />
            </g>
            <g className="mascot-arm-right">
              <ellipse cx="158" cy="176" rx="13" ry="21" transform="rotate(-22 158 176)" fill="#8B5CF6" stroke="#2E1065" strokeWidth="3" />
            </g>

            {/* Mascot plush torso & festive waistcoat */}
            <ellipse cx="110" cy="186" rx="46" ry="40" fill="#7C3AED" stroke="#2E1065" strokeWidth="3" />
            <path d="M78 158 Q110 174 142 158 L138 206 Q110 214 82 206 Z" fill="#F97316" stroke="#FACC15" strokeWidth="2.5" />

            {/* Elephant head, ears, crown, and trunk */}
            <g className="mascot-head">
              <ellipse cx="54" cy="98" rx="30" ry="38" fill="#8B5CF6" stroke="#2E1065" strokeWidth="3" />
              <ellipse cx="56" cy="100" rx="18" ry="25" fill="#FDE68A" />
              <ellipse cx="166" cy="98" rx="30" ry="38" fill="#8B5CF6" stroke="#2E1065" strokeWidth="3" />
              <ellipse cx="164" cy="100" rx="18" ry="25" fill="#FDE68A" />
              <circle cx="110" cy="98" r="41" fill="#A78BFA" stroke="#2E1065" strokeWidth="3" />
              <polygon points="86,62 94,40 110,54 126,40 134,62" fill="#FACC15" stroke="#EA580C" strokeWidth="2.5" strokeLinejoin="round" />
              <circle cx="94" cy="92" r="5" fill="#1E0B3B" />
              <circle cx="96" cy="90" r="1.8" fill="#FFFFFF" />
              <circle cx="126" cy="92" r="5" fill="#1E0B3B" />
              <circle cx="128" cy="90" r="1.8" fill="#FFFFFF" />
              <path
                d="M110 102 C110 124 126 132 134 120 C138 114 132 108 126 112"
                fill="none"
                stroke="#7C3AED"
                strokeWidth="12"
                strokeLinecap="round"
              />
              <path
                d="M110 102 C110 124 126 132 134 120 C138 114 132 108 126 112"
                fill="none"
                stroke="#C4B5FD"
                strokeWidth="6"
                strokeLinecap="round"
              />
              <path d="M94 114 Q102 120 108 115" fill="none" stroke="#2E1065" strokeWidth="2.5" strokeLinecap="round" />
            </g>
          </g>
        </svg>
      );

    case 'bunny':
      return (
        <svg viewBox="0 0 220 240" className="h-full w-full overflow-visible" aria-hidden="true">
          {/* Feet */}
          <g className="mascot-foot-left">
            <ellipse cx="88" cy="223" rx="20" ry="10" fill="#FACC15" stroke="#4C1D95" strokeWidth="2.5" />
          </g>
          <g className="mascot-foot-right">
            <ellipse cx="132" cy="223" rx="20" ry="10" fill="#FACC15" stroke="#4C1D95" strokeWidth="2.5" />
          </g>

          <g className="mascot-body">
            {/* Arms */}
            <g className="mascot-arm-left">
              <ellipse cx="64" cy="176" rx="13" ry="22" transform="rotate(24 64 176)" fill="#FFFFFF" stroke="#4C1D95" strokeWidth="3" />
            </g>
            <g className="mascot-arm-right">
              <ellipse cx="156" cy="176" rx="13" ry="22" transform="rotate(-24 156 176)" fill="#FFFFFF" stroke="#4C1D95" strokeWidth="3" />
            </g>

            {/* Mascot plush torso & festive collar */}
            <ellipse cx="110" cy="186" rx="43" ry="40" fill="#FFFFFF" stroke="#4C1D95" strokeWidth="3" />
            <ellipse cx="110" cy="190" rx="24" ry="25" fill="#FEF9C3" />
            <path d="M84 147 Q110 158 136 147" fill="none" stroke="#EA580C" strokeWidth="7" strokeLinecap="round" />
            <circle cx="110" cy="153" r="6" fill="#FACC15" />

            {/* Bunny head & tall ears */}
            <g className="mascot-head">
              <ellipse cx="88" cy="48" rx="14" ry="38" transform="rotate(-10 88 48)" fill="#FFFFFF" stroke="#4C1D95" strokeWidth="3" />
              <ellipse cx="89" cy="50" rx="7" ry="26" transform="rotate(-10 89 50)" fill="#FDBA74" />
              <ellipse cx="132" cy="48" rx="14" ry="38" transform="rotate(10 132 48)" fill="#FFFFFF" stroke="#4C1D95" strokeWidth="3" />
              <ellipse cx="131" cy="50" rx="7" ry="26" transform="rotate(10 131 50)" fill="#FDBA74" />
              <ellipse cx="110" cy="108" rx="41" ry="36" fill="#FFFFFF" stroke="#4C1D95" strokeWidth="3" />
              <circle cx="95" cy="102" r="5.5" fill="#2E1065" />
              <circle cx="97" cy="100" r="2" fill="#FFFFFF" />
              <circle cx="125" cy="102" r="5.5" fill="#2E1065" />
              <circle cx="127" cy="100" r="2" fill="#FFFFFF" />
              <ellipse cx="82" cy="114" rx="6" ry="3.5" fill="#F97316" fillOpacity="0.55" />
              <ellipse cx="138" cy="114" rx="6" ry="3.5" fill="#F97316" fillOpacity="0.55" />
              <polygon points="110,111 104,116 116,116" fill="#F97316" />
              <path d="M99 122 Q110 130 121 122" fill="none" stroke="#2E1065" strokeWidth="2.6" strokeLinecap="round" />
            </g>
          </g>
        </svg>
      );
  }
}

export function MascotArtwork({
  slot,
  size = 'card',
  isDancing = false,
  priority = false,
  isActive = false,
}: MascotArtworkProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const primarySrc = slot.imageUrl?.trim() || slot.webpUrl?.trim() || '';
  const hasPhotoSource = Boolean(primarySrc);

  const [loadStatus, setLoadStatus] = useState<ImageLoadStatus>(
    hasPhotoSource ? 'loading' : 'idle'
  );

  // Reset image status cleanly whenever centralized imageUrl or webpUrl changes
  useEffect(() => {
    if (!hasPhotoSource) {
      setLoadStatus('idle');
      return;
    }

    const img = imgRef.current;
    if (img && img.complete) {
      setLoadStatus(img.naturalWidth > 0 ? 'loaded' : 'error');
    } else {
      setLoadStatus('loading');
    }
  }, [hasPhotoSource, primarySrc, slot.webpUrl]);

  const stagePalette = {
    purple: {
      bg: 'from-[#2E1065] via-[#4C1D95] to-[#1E0B3B]',
      ring: '#FACC15',
    },
    orange: {
      bg: 'from-[#431407] via-[#7C2D12] to-[#2E1065]',
      ring: '#FACC15',
    },
    yellow: {
      bg: 'from-[#3B0764] via-[#5B21B6] to-[#713F12]',
      ring: '#F97316',
    },
  }[slot.accentTone];

  const showPhoto = hasPhotoSource && loadStatus !== 'error';
  const resolvedFit = resolveImageFit(slot, primarySrc);
  const isCutout = resolvedFit === 'contain';
  const objectPosition = isCutout
    ? slot.imageFit === 'contain' && slot.imagePosition
      ? slot.imagePosition
      : '50% 100%'
    : slot.imagePosition || '50% 20%';

  const imgWidth = size === 'modal' ? 640 : 480;
  const imgHeight = size === 'modal' ? 480 : 516;
  const imgSizes =
    size === 'modal'
      ? '(max-width: 640px) 92vw, 460px'
      : '(max-width: 640px) 228px, (max-width: 1024px) 260px, 284px';

  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl bg-gradient-to-b ${stagePalette.bg} ${
        size === 'modal' ? 'aspect-[4/3]' : 'aspect-[4/4.3]'
      } ${isDancing ? 'mascot-dancing' : ''}`}
    >
      {/* Stage spotlight & pedestal backdrop (shown for illustrations and transparent PNG/WebP cutouts) */}
      {(!showPhoto || isCutout) && (
        <svg
          viewBox="0 0 240 260"
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id={`stage-halo-${slot.id}-${size}`} cx="50%" cy="84%" r="50%">
              <stop offset="0%" stopColor={stagePalette.ring} stopOpacity="0.36" />
              <stop offset="100%" stopColor="#1E0B3B" stopOpacity="0" />
            </radialGradient>
          </defs>
          <g className="mascot-stage-shadow">
            <ellipse cx="120" cy="222" rx="92" ry="28" fill={`url(#stage-halo-${slot.id}-${size})`} />
            <ellipse
              cx="120"
              cy="222"
              rx="74"
              ry="14"
              fill="none"
              stroke={stagePalette.ring}
              strokeOpacity="0.45"
              strokeWidth="1.75"
            />
          </g>
        </svg>
      )}

      {showPhoto ? (
        <div className="relative h-full w-full">
          {/* Non-shifting loading placeholder until the photograph finishes decoding */}
          {loadStatus === 'loading' && (
            <div
              aria-hidden="true"
              className="absolute inset-0 flex flex-col items-center justify-center bg-[#2E1065]/45 px-4 text-center"
            >
              <div className="h-12 w-12 rounded-full border-2 border-[#FACC15]/30 border-t-[#FACC15] motion-safe:animate-spin" />
              <span className="mt-3 text-xs font-medium tracking-[0.01em] text-white/80">
                Loading mascot photo...
              </span>
            </div>
          )}

          {/* Progressive <picture> supporting WebP, transparent PNG, and JPG costume photos */}
          <picture className="block h-full w-full">
            {slot.webpUrl && slot.imageUrl && slot.webpUrl !== slot.imageUrl && (
              <source type="image/webp" srcSet={slot.webpUrl} sizes={imgSizes} />
            )}
            <img
              ref={imgRef}
              src={primarySrc}
              alt={slot.imageAlt || slot.name}
              width={imgWidth}
              height={imgHeight}
              sizes={imgSizes}
              loading={priority ? 'eager' : 'lazy'}
              decoding="async"
              fetchPriority={isActive ? 'high' : 'auto'}
              draggable={false}
              referrerPolicy="no-referrer"
              onLoad={() => setLoadStatus('loaded')}
              onError={() => setLoadStatus('error')}
              style={{ objectPosition }}
              className={`h-full w-full select-none transition-opacity duration-200 ${
                loadStatus === 'loaded' ? 'opacity-100' : 'opacity-0'
              } ${
                isCutout
                  ? 'mascot-photo-cutout object-contain p-3 pb-2 pt-6 drop-shadow-[0_14px_18px_rgba(14,4,33,0.55)]'
                  : 'mascot-photo-framed object-cover'
              }`}
            />
          </picture>

          {/* Subtle edge framing scrim for full-bleed JPG photos so costume details stay crisp */}
          {!isCutout && loadStatus === 'loaded' && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1E0B3B]/45 via-transparent to-[#1E0B3B]/15"
            />
          )}

          {/* Quiet slot code label on real photos */}
          <div className="pointer-events-none absolute inset-x-3.5 top-3 flex items-center justify-between text-[11px] font-medium tracking-[0.01em] text-[#FDE68A] drop-shadow-xs">
            <span>{slot.slotCode}</span>
          </div>
        </div>
      ) : (
        <div
          className="relative flex h-full w-full flex-col justify-between p-4"
          role="img"
          aria-label={slot.imageAlt || `Temporary mascot illustration for ${slot.name}`}
        >
          {/* Header metadata line */}
          <div className="relative flex items-center justify-between text-[11px] font-medium tracking-[0.01em] text-[#FDE68A]">
            <span>{slot.slotCode}</span>
            <span className="text-white/80">
              {loadStatus === 'error'
                ? 'Photo unavailable · Preview'
                : 'Temporary Illustration'}
            </span>
          </div>

          {/* Mascot costume character */}
          <div className="relative mx-auto flex w-full max-w-[175px] flex-1 items-center justify-center py-1">
            <CharacterSvg illustrationKey={slot.illustrationKey} />
          </div>

          {/* Bottom photo replacement label */}
          <div className="relative text-center text-[11px] font-medium tracking-[0.01em] text-white/75">
            Ready for PNG, WebP, or JPG costume photo
          </div>
        </div>
      )}
    </div>
  );
}
