import { ABOUT_CONTENT, BRAND } from '../data/siteContent';

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-[#2E1065] py-20 text-white sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Editorial Story Column */}
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold tracking-[0.01em] text-[#FACC15]">
              {ABOUT_CONTENT.kicker}
            </p>
            <h2
              id="about-heading"
              className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight text-white [text-wrap:balance] sm:text-4xl"
            >
              {ABOUT_CONTENT.heading}
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed tracking-[0.01em] text-[#E9D5FF]">
              {ABOUT_CONTENT.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 border-t border-white/15 pt-6 text-sm tracking-[0.01em] text-[#FDE68A]">
              <span>{BRAND.tagline}</span>
              <span aria-hidden="true" className="mx-2 text-white/35">
                ·
              </span>
              <span className="text-white/85">{BRAND.location}</span>
            </div>
          </div>

          {/* Who We Serve Column */}
          <div className="flex flex-col justify-center lg:col-span-5">
            <div className="rounded-3xl border border-white/15 bg-white/[0.06] p-6 sm:p-8">
              <h3 className="font-display text-xl font-bold tracking-[0.01em] text-white">
                Built for every kind of host
              </h3>
              <p className="mt-2 text-sm leading-relaxed tracking-[0.01em] text-[#DDD6FE]">
                Cheerful, family-friendly mascot performances tailored to the mood and audience of your occasion.
              </p>

              <div className="mt-6 divide-y divide-white/12">
                {ABOUT_CONTENT.audiences.map((audience) => (
                  <div key={audience.title} className="py-4 first:pt-0 last:pb-0">
                    <h4 className="font-display text-base font-bold tracking-[0.01em] text-[#FACC15]">
                      {audience.title}
                    </h4>
                    <p className="mt-1 text-sm leading-relaxed tracking-[0.01em] text-white/85">
                      {audience.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
