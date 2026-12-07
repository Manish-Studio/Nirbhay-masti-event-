import { ArrowRight } from 'lucide-react';
import { BRAND, HERO_CONTENT } from '../data/siteContent';

interface HeroProps {
  onNavigate: (href: string) => void;
}

export function Hero({ onNavigate }: HeroProps) {
  const handleAction = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    event.preventDefault();
    onNavigate(href);
  };

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-gradient-to-b from-[#FAF8FF] via-white to-white py-14 sm:py-20 lg:py-24"
    >
      {/* Subtle geometric background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#FACC15]/18 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#4C1D95]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Copy & Primary Actions */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-sm font-semibold text-[#EA580C]">
              <span>{BRAND.tagline}</span>
              <span aria-hidden="true" className="mx-2 text-[#2E1065]/35">
                ·
              </span>
              <span className="text-[#4C1D95]">{BRAND.category}</span>
            </p>

            <h1
              id="hero-heading"
              className="mt-4 max-w-xl font-display text-[clamp(2.35rem,4.4vw,3.75rem)] font-extrabold leading-[1.08] tracking-tight text-[#2E1065] [text-wrap:balance]"
            >
              {HERO_CONTENT.heading}
            </h1>

            <p className="mt-5 max-w-lg text-base leading-relaxed text-[#4A3A63] sm:text-lg">
              {HERO_CONTENT.supportingText}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#services"
                onClick={(e) => handleAction(e, '#services')}
                className="inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-xl bg-[#EA580C] px-6 py-3 text-sm font-semibold text-white transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#C2410C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E1065] sm:text-base"
              >
                <span>{HERO_CONTENT.primaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                onClick={(e) => handleAction(e, '#contact')}
                className="inline-flex min-h-12 items-center justify-center whitespace-nowrap shrink-0 rounded-xl border-2 border-[#2E1065]/20 bg-white px-6 py-3 text-sm font-semibold text-[#2E1065] transition-all duration-150 hover:-translate-y-0.5 hover:border-[#2E1065] hover:bg-[#FAF8FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C] sm:text-base"
              >
                {HERO_CONTENT.secondaryCta}
              </a>
            </div>

            <div className="mt-8 border-t border-[#2E1065]/10 pt-5 text-sm text-[#5A4975]">
              <span>Serving {BRAND.location}</span>
              <span aria-hidden="true" className="mx-2 text-[#2E1065]/30">
                ·
              </span>
              <span>Animal &amp; Cartoon Mascot Performances</span>
            </div>
          </div>

          {/* Right Column: Exciting Stage Frame with Reserved Space for Future Mascot Image */}
          <div className="flex lg:col-span-6">
            <div className="relative flex min-h-[360px] w-full flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br from-[#2E1065] via-[#3F1680] to-[#1E0B3B] p-6 text-white shadow-xl shadow-[#2E1065]/15 sm:min-h-[430px] sm:p-8">
              {/* Celebratory stage spotlight graphics */}
              <svg
                aria-hidden="true"
                viewBox="0 0 600 480"
                className="pointer-events-none absolute inset-0 h-full w-full"
                preserveAspectRatio="xMidYMid slice"
              >
                <defs>
                  <linearGradient id="hero-beam-left" x1="0%" y1="0%" x2="55%" y2="100%">
                    <stop offset="0%" stopColor="#FACC15" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#FACC15" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient id="hero-beam-right" x1="100%" y1="0%" x2="45%" y2="100%">
                    <stop offset="0%" stopColor="#F97316" stopOpacity="0.26" />
                    <stop offset="100%" stopColor="#F97316" stopOpacity="0" />
                  </linearGradient>
                  <radialGradient id="stage-glow" cx="50%" cy="88%" r="48%">
                    <stop offset="0%" stopColor="#FACC15" stopOpacity="0.34" />
                    <stop offset="65%" stopColor="#F97316" stopOpacity="0.1" />
                    <stop offset="100%" stopColor="#2E1065" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Spotlight beams */}
                <polygon points="40,0 165,0 385,480 190,480" fill="url(#hero-beam-left)" />
                <polygon points="435,0 560,0 410,480 215,480" fill="url(#hero-beam-right)" />

                {/* Stage floor glow and rings */}
                <ellipse cx="300" cy="415" rx="235" ry="62" fill="url(#stage-glow)" />
                <ellipse
                  cx="300"
                  cy="415"
                  rx="195"
                  ry="34"
                  fill="none"
                  stroke="#FACC15"
                  strokeOpacity="0.38"
                  strokeWidth="2"
                />
                <ellipse
                  cx="300"
                  cy="415"
                  rx="145"
                  ry="22"
                  fill="none"
                  stroke="#F97316"
                  strokeOpacity="0.45"
                  strokeWidth="1.5"
                />

                {/* Minimal festive confetti shapes */}
                <rect x="78" y="88" width="14" height="6" rx="3" fill="#FACC15" transform="rotate(-24 78 88)" opacity="0.85" />
                <rect x="498" y="102" width="14" height="6" rx="3" fill="#F97316" transform="rotate(28 498 102)" opacity="0.85" />
                <circle cx="116" cy="186" r="5" fill="#F97316" opacity="0.7" />
                <circle cx="486" cy="204" r="6" fill="#FACC15" opacity="0.7" />
                <rect x="442" y="64" width="10" height="10" rx="2" fill="#FACC15" transform="rotate(18 442 64)" opacity="0.5" />
                <rect x="134" y="62" width="9" height="9" rx="2" fill="#FFFFFF" transform="rotate(-15 134 62)" opacity="0.3" />
              </svg>

              {/* Top framing line */}
              <div className="relative flex items-center justify-between text-xs font-medium tracking-[0.01em] text-[#FDE68A]">
                <span>{HERO_CONTENT.reservedVisualTitle}</span>
                <span className="text-white/75">Stage Preview Frame</span>
              </div>

              {/* Center Reserved Mascot Visual Area */}
              <div className="relative my-6 flex flex-1 flex-col items-center justify-center rounded-2xl border border-dashed border-[#FACC15]/45 bg-white/[0.06] px-6 py-10 text-center backdrop-blur-[2px]">
                {/* Stylized friendly mascot stage silhouette */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 160 140"
                  className="mb-4 h-28 w-32 sm:h-32 sm:w-36"
                >
                  {/* Mascot friendly bear/character head silhouette outline */}
                  <circle cx="48" cy="40" r="16" fill="#F97316" fillOpacity="0.22" stroke="#FACC15" strokeWidth="2.5" />
                  <circle cx="112" cy="40" r="16" fill="#F97316" fillOpacity="0.22" stroke="#FACC15" strokeWidth="2.5" />
                  <circle cx="80" cy="64" r="34" fill="#4C1D95" fillOpacity="0.55" stroke="#FACC15" strokeWidth="2.5" />
                  {/* Party hat */}
                  <polygon points="80,10 64,34 96,34" fill="#F97316" stroke="#FACC15" strokeWidth="2" strokeLinejoin="round" />
                  <circle cx="80" cy="10" r="4" fill="#FACC15" />
                  {/* Expressive happy eyes & smile */}
                  <circle cx="69" cy="60" r="3.5" fill="#FFFFFF" />
                  <circle cx="91" cy="60" r="3.5" fill="#FFFFFF" />
                  <path
                    d="M68 74 Q80 84 92 74"
                    fill="none"
                    stroke="#FACC15"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />
                  {/* Shoulders / cheering arms */}
                  <path
                    d="M42 126 C44 102 60 96 80 96 C100 96 116 102 118 126"
                    fill="#F97316"
                    fillOpacity="0.25"
                    stroke="#FFFFFF"
                    strokeOpacity="0.7"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>

                <p className="font-display text-lg font-bold tracking-[0.01em] text-white sm:text-xl">
                  Future Mascot Visual Space
                </p>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#E9D5FF]">
                  {HERO_CONTENT.reservedVisualNote}
                </p>
              </div>

              {/* Bottom caption */}
              <div className="relative flex flex-wrap items-center justify-between gap-2 text-xs tracking-[0.01em] text-white/80">
                <span>Cheerful Character Performances</span>
                <span className="font-semibold text-[#FACC15]">{BRAND.tagline}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
