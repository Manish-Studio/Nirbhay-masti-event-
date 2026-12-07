import { MASCOT_GALLERY_SLOTS, MascotPreviewSlot } from '../data/siteContent';

function MascotPlaceholderVisual({ slot }: { slot: MascotPreviewSlot }) {
  const palette = {
    purple: {
      bg: 'from-[#2E1065] to-[#4C1D95]',
      ring: '#FACC15',
      fill: '#F97316',
    },
    orange: {
      bg: 'from-[#431407] via-[#7C2D12] to-[#2E1065]',
      ring: '#FACC15',
      fill: '#FACC15',
    },
    yellow: {
      bg: 'from-[#3B0764] via-[#4C1D95] to-[#713F12]',
      ring: '#F97316',
      fill: '#FACC15',
    },
  }[slot.accentTone];

  return (
    <div
      className={`relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-gradient-to-b ${palette.bg} p-5`}
      role="img"
      aria-label={`Mascot character photo placeholder for ${slot.name}`}
    >
      {/* Subtle spotlight stage backdrop */}
      <svg
        viewBox="0 0 240 300"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={`glow-${slot.id}`} cx="50%" cy="82%" r="48%">
            <stop offset="0%" stopColor={palette.ring} stopOpacity="0.32" />
            <stop offset="100%" stopColor="#2E1065" stopOpacity="0" />
          </radialGradient>
        </defs>

        <ellipse cx="120" cy="242" rx="88" ry="26" fill={`url(#glow-${slot.id})`} />
        <ellipse
          cx="120"
          cy="242"
          rx="72"
          ry="15"
          fill="none"
          stroke={palette.ring}
          strokeOpacity="0.45"
          strokeWidth="1.75"
        />

        {/* Stylized playful mascot silhouette placeholder */}
        <circle cx="88" cy="100" r="15" fill={palette.fill} fillOpacity="0.2" stroke={palette.ring} strokeWidth="2" />
        <circle cx="152" cy="100" r="15" fill={palette.fill} fillOpacity="0.2" stroke={palette.ring} strokeWidth="2" />
        <circle cx="120" cy="126" r="34" fill="#FFFFFF" fillOpacity="0.1" stroke="#FFFFFF" strokeOpacity="0.65" strokeWidth="2" />
        <circle cx="109" cy="122" r="3" fill="#FFFFFF" />
        <circle cx="131" cy="122" r="3" fill="#FFFFFF" />
        <path
          d="M108 136 Q120 146 132 136"
          fill="none"
          stroke={palette.ring}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M78 214 C80 176 96 164 120 164 C144 164 160 176 162 214"
          fill="#FFFFFF"
          fillOpacity="0.08"
          stroke="#FFFFFF"
          strokeOpacity="0.55"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>

      {/* Top slot label */}
      <div className="relative flex items-center justify-between text-xs font-medium tracking-[0.01em] text-[#FDE68A]">
        <span>{slot.slotCode}</span>
        <span className="text-white/75">Photo Placeholder</span>
      </div>

      {/* Bottom framed label */}
      <div className="absolute inset-x-4 bottom-4 rounded-xl border border-dashed border-white/25 bg-[#1E0B3B]/70 px-3.5 py-2.5 text-center backdrop-blur-xs">
        <p className="text-xs font-medium tracking-[0.01em] text-white/90">
          Character Image Space
        </p>
      </div>
    </div>
  );
}

export function MascotGallery() {
  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="bg-[#FAF8FF] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#EA580C]">
              Mascot Gallery Preview
            </p>
            <h2
              id="gallery-heading"
              className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#2E1065] [text-wrap:balance] sm:text-4xl"
            >
              Meet our character lineup.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#4A3A63]">
              A preview of reserved visual spaces for our animal and cartoon mascot performers. Real character photos and an interactive 3D mascot runway showcase will be added in upcoming steps.
            </p>
          </div>

          <p className="text-sm font-medium text-[#5B21B6]">
            Reserved for future interactive 3D mascot runway
          </p>
        </div>

        {/* Clean Responsive Grid of Character Placeholders */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {MASCOT_GALLERY_SLOTS.map((slot) => (
            <article
              key={slot.id}
              className="flex flex-col rounded-2xl border border-[#2E1065]/10 bg-white p-4 transition-all duration-200 hover:-translate-y-1 hover:border-[#EA580C]/35 hover:shadow-lg hover:shadow-[#2E1065]/8"
            >
              <MascotPlaceholderVisual slot={slot} />

              <div className="mt-4 px-1 pb-1">
                <p className="text-xs font-medium text-[#6B5A87]">
                  <span>{slot.characterType}</span>
                  <span aria-hidden="true" className="mx-1.5 text-[#2E1065]/30">
                    ·
                  </span>
                  <span>{slot.idealFor}</span>
                </p>
                <h3 className="mt-1.5 font-display text-lg font-bold text-[#2E1065]">
                  {slot.name}
                </h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
