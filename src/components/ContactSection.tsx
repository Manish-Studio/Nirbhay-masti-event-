import { useEffect, useState } from 'react';
import { Info, MapPin, Mail, Phone, MessageSquare } from 'lucide-react';
import { CONTACT_PLACEHOLDERS, SERVICES } from '../data/siteContent';

interface ContactSectionProps {
  selectedEventType: string;
}

interface FormState {
  name: string;
  phone: string;
  eventType: string;
  eventDate: string;
  eventLocation: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  eventType?: string;
}

export function ContactSection({ selectedEventType }: ContactSectionProps) {
  const [formState, setFormState] = useState<FormState>({
    name: '',
    phone: '',
    eventType: selectedEventType || '',
    eventDate: '',
    eventLocation: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [previewNoticeVisible, setPreviewNoticeVisible] = useState(false);

  useEffect(() => {
    if (selectedEventType) {
      setFormState((prev) => ({ ...prev, eventType: selectedEventType }));
      setErrors((prev) => ({ ...prev, eventType: undefined }));
      setPreviewNoticeVisible(false);
    }
  }, [selectedEventType]);

  const handleChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = event.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (previewNoticeVisible) {
      setPreviewNoticeVisible(false);
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: FormErrors = {};
    if (!formState.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }

    const cleanedPhone = formState.phone.replace(/[\s()-]/g, '');
    if (!cleanedPhone) {
      nextErrors.phone = 'Please enter your phone number.';
    } else if (!/^\+?[0-9]{7,15}$/.test(cleanedPhone)) {
      nextErrors.phone = 'Please enter a valid phone number (digits only).';
    }

    if (!formState.eventType) {
      nextErrors.eventType = 'Please choose an event type.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setPreviewNoticeVisible(false);
      return;
    }

    setErrors({});
    // Frontend UI preview only — transparently inform the user that no backend submission is connected yet.
    setPreviewNoticeVisible(true);
  };

  const handleReset = () => {
    setFormState({
      name: '',
      phone: '',
      eventType: '',
      eventDate: '',
      eventLocation: '',
      message: '',
    });
    setErrors({});
    setPreviewNoticeVisible(false);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Location & Honest Contact Placeholders */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#EA580C]">
              Contact &amp; Event Enquiry
            </p>
            <h2
              id="contact-heading"
              className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#2E1065] [text-wrap:balance] sm:text-4xl"
            >
              Plan your upcoming celebration.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4A3A63]">
              Share your celebration details below to prepare your event enquiry for mascot dance performances and character appearances.
            </p>

            <div className="mt-8 space-y-5 border-t border-[#2E1065]/10 pt-7">
              <div className="flex items-start gap-3.5">
                <MapPin
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#EA580C]"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-sm font-semibold text-[#2E1065]">
                    Location
                  </h3>
                  <p className="mt-0.5 text-sm text-[#4A3A63]">
                    {CONTACT_PLACEHOLDERS.location}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#4C1D95]"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-sm font-semibold text-[#2E1065]">
                    Phone
                  </h3>
                  <p className="mt-0.5 text-sm text-[#6B5A87]">
                    {CONTACT_PLACEHOLDERS.phonePlaceholder}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#4C1D95]"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-sm font-semibold text-[#2E1065]">
                    Email
                  </h3>
                  <p className="mt-0.5 text-sm text-[#6B5A87]">
                    {CONTACT_PLACEHOLDERS.emailPlaceholder}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MessageSquare
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#4C1D95]"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-sm font-semibold text-[#2E1065]">
                    WhatsApp
                  </h3>
                  <p className="mt-0.5 text-sm text-[#6B5A87]">
                    {CONTACT_PLACEHOLDERS.whatsappPlaceholder}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Enquiry Form UI */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#2E1065]/12 bg-[#FAF8FF] p-6 sm:p-8">
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="enquiry-name"
                      className="block text-sm font-semibold text-[#2E1065]"
                    >
                      Name <span className="text-[#EA580C]">*</span>
                    </label>
                    <input
                      id="enquiry-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={formState.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'enquiry-name-error' : undefined}
                      className="mt-1.5 block min-h-11 w-full rounded-xl border border-[#2E1065]/18 bg-white px-4 py-2.5 text-sm text-[#1E1033] placeholder:text-[#8E7FA6] transition-colors focus:border-[#EA580C] focus:outline-none focus:ring-2 focus:ring-[#EA580C]/20"
                    />
                    {errors.name && (
                      <p
                        id="enquiry-name-error"
                        className="mt-1.5 text-xs font-medium text-[#C2410C]"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-phone"
                      className="block text-sm font-semibold text-[#2E1065]"
                    >
                      Phone Number <span className="text-[#EA580C]">*</span>
                    </label>
                    <input
                      id="enquiry-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      required
                      value={formState.phone}
                      onChange={handleChange}
                      placeholder="Enter your contact number"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'enquiry-phone-error' : undefined}
                      className="mt-1.5 block min-h-11 w-full rounded-xl border border-[#2E1065]/18 bg-white px-4 py-2.5 text-sm text-[#1E1033] placeholder:text-[#8E7FA6] transition-colors focus:border-[#EA580C] focus:outline-none focus:ring-2 focus:ring-[#EA580C]/20"
                    />
                    {errors.phone && (
                      <p
                        id="enquiry-phone-error"
                        className="mt-1.5 text-xs font-medium text-[#C2410C]"
                      >
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="enquiry-event-type"
                      className="block text-sm font-semibold text-[#2E1065]"
                    >
                      Event Type <span className="text-[#EA580C]">*</span>
                    </label>
                    <select
                      id="enquiry-event-type"
                      name="eventType"
                      required
                      value={formState.eventType}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.eventType)}
                      aria-describedby={
                        errors.eventType ? 'enquiry-event-type-error' : undefined
                      }
                      className="mt-1.5 block min-h-11 w-full rounded-xl border border-[#2E1065]/18 bg-white px-4 py-2.5 text-sm text-[#1E1033] transition-colors focus:border-[#EA580C] focus:outline-none focus:ring-2 focus:ring-[#EA580C]/20"
                    >
                      <option value="">Select event type</option>
                      {SERVICES.map((service) => (
                        <option key={service.id} value={service.title}>
                          {service.title}
                        </option>
                      ))}
                      <option value="Other Celebration">Other Celebration</option>
                    </select>
                    {errors.eventType && (
                      <p
                        id="enquiry-event-type-error"
                        className="mt-1.5 text-xs font-medium text-[#C2410C]"
                      >
                        {errors.eventType}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-date"
                      className="block text-sm font-semibold text-[#2E1065]"
                    >
                      Event Date
                    </label>
                    <input
                      id="enquiry-date"
                      name="eventDate"
                      type="date"
                      value={formState.eventDate}
                      onChange={handleChange}
                      className="mt-1.5 block min-h-11 w-full rounded-xl border border-[#2E1065]/18 bg-white px-4 py-2.5 text-sm text-[#1E1033] transition-colors focus:border-[#EA580C] focus:outline-none focus:ring-2 focus:ring-[#EA580C]/20"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-location"
                    className="block text-sm font-semibold text-[#2E1065]"
                  >
                    Event Location
                  </label>
                  <input
                    id="enquiry-location"
                    name="eventLocation"
                    type="text"
                    value={formState.eventLocation}
                    onChange={handleChange}
                    placeholder="Venue or area (e.g., Kosi Kalan, Mathura)"
                    className="mt-1.5 block min-h-11 w-full rounded-xl border border-[#2E1065]/18 bg-white px-4 py-2.5 text-sm text-[#1E1033] placeholder:text-[#8E7FA6] transition-colors focus:border-[#EA580C] focus:outline-none focus:ring-2 focus:ring-[#EA580C]/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="enquiry-message"
                    className="block text-sm font-semibold text-[#2E1065]"
                  >
                    Message
                  </label>
                  <textarea
                    id="enquiry-message"
                    name="message"
                    rows={4}
                    value={formState.message}
                    onChange={handleChange}
                    placeholder="Tell us about your event timing, preferred mascot characters, or any special requests."
                    className="mt-1.5 block w-full rounded-xl border border-[#2E1065]/18 bg-white px-4 py-3 text-sm text-[#1E1033] placeholder:text-[#8E7FA6] transition-colors focus:border-[#EA580C] focus:outline-none focus:ring-2 focus:ring-[#EA580C]/20"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="submit"
                    className="inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-xl bg-[#EA580C] px-7 py-3 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#C2410C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E1065]"
                  >
                    Send Enquiry
                  </button>

                  {previewNoticeVisible && (
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-xl border border-[#2E1065]/20 bg-white px-5 py-3 text-sm font-semibold text-[#2E1065] transition-colors duration-150 hover:bg-[#F3EEFF]"
                    >
                      Clear Form
                    </button>
                  )}
                </div>

                {previewNoticeVisible && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="flex items-start gap-3 rounded-2xl border border-[#4C1D95]/20 bg-white p-4 text-sm text-[#2E1065]"
                  >
                    <Info
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#EA580C]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-[#2E1065]">
                        Frontend Form Preview Only
                      </p>
                      <p className="mt-1 leading-relaxed text-[#4A3A63]">
                        Your details look ready, and no data was sent. Online enquiry submission will be connected in a future step once the booking system is configured.
                      </p>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
