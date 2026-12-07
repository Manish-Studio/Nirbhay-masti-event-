import {
  BRAND,
  CONTACT_PLACEHOLDERS,
  NAV_ITEMS,
  SERVICES,
  SOCIAL_PLACEHOLDERS,
  ServiceItem,
} from '../data/siteContent';

interface FooterProps {
  onNavigate: (href: string) => void;
  onSelectServiceFromFooter: (service: ServiceItem) => void;
}

export function Footer({
  onNavigate,
  onSelectServiceFromFooter,
}: FooterProps) {
  const handleNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    event.preventDefault();
    onNavigate(href);
  };

  return (
    <footer className="bg-[#1E0B3B] text-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand Summary */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, '#home')}
              className="font-display text-xl font-extrabold tracking-tight text-white hover:text-[#FACC15]"
            >
              {BRAND.name}
            </a>
            <p className="mt-1.5 text-sm font-semibold tracking-[0.01em] text-[#FACC15]">
              {BRAND.tagline}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed tracking-[0.01em] text-[#DDD6FE]">
              {BRAND.shortDescription}
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold tracking-[0.01em] text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#DDD6FE]">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className="transition-colors duration-150 hover:text-[#FACC15]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Links */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold tracking-[0.01em] text-white">
              Our Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#DDD6FE]">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectServiceFromFooter(service)}
                    className="text-left transition-colors duration-150 hover:text-[#FACC15]"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social Placeholders */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold tracking-[0.01em] text-white">
              Contact &amp; Social
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#DDD6FE]">
              <li>{CONTACT_PLACEHOLDERS.location}</li>
              <li>
                <a
                  href={`mailto:${CONTACT_PLACEHOLDERS.businessEmail}`}
                  className="text-white/90 transition-colors duration-150 hover:text-[#FACC15]"
                >
                  {CONTACT_PLACEHOLDERS.businessEmail}
                </a>
              </li>
              <li className="text-white/65">{CONTACT_PLACEHOLDERS.phonePlaceholder}</li>
            </ul>

            <div className="mt-5 border-t border-white/12 pt-4">
              <p className="text-xs font-semibold tracking-[0.01em] text-[#FACC15]">
                Social Media Placeholders
              </p>
              <ul className="mt-2.5 space-y-1.5 text-xs text-white/75">
                {SOCIAL_PLACEHOLDERS.map((social) => (
                  <li key={social.name} className="flex items-center justify-between gap-2">
                    <span className="font-medium text-white/90">{social.name}</span>
                    <span>{social.status}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/12 pt-6 text-xs tracking-[0.01em] text-white/70 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {BRAND.name}. All rights reserved.</p>
          <p>{BRAND.category} · {BRAND.location}</p>
        </div>
      </div>
    </footer>
  );
}
