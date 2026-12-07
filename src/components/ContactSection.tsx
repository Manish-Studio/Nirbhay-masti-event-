import { useEffect, useRef, useState } from 'react';
import { useForm, ValidationError } from '@formspree/react';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  RotateCcw,
} from 'lucide-react';
import {
  CONTACT_PLACEHOLDERS,
  MASCOT_GALLERY_SLOTS,
  SERVICES,
} from '../data/siteContent';

interface ContactSectionProps {
  selectedEventType: string;
  selectedService?: string;
  selectedMascot?: string;
  onClearExternalSelections?: () => void;
}

interface FormState {
  name: string;
  phone: string;
  eventType: string;
  eventDate: string;
  eventLocation: string;
  selectedMascot: string;
  message: string;
  /** Honeypot spam-protection field — must remain empty for legitimate submissions. */
  _gotcha: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  eventType?: string;
}

interface EnquirySubmissionPayload {
  _subject: string;
  name: string;
  phone: string;
  eventType: string;
  eventDate: string;
  eventLocation: string;
  selectedService?: string;
  selectedMascot?: string;
  message: string;
  _gotcha: string;
  [key: string]: string | undefined;
}

const DEFAULT_FORMSPREE_ENDPOINT = 'https://formspree.io/f/xqpbkrez';

function extractFormspreeFormId(rawEndpoint: unknown): string {
  const value =
    typeof rawEndpoint === 'string' && rawEndpoint.trim()
      ? rawEndpoint.trim()
      : DEFAULT_FORMSPREE_ENDPOINT;

  // Support either full URL (https://formspree.io/f/xqpbkrez) or bare form ID (xqpbkrez)
  try {
    const parsed = new URL(value);
    const segments = parsed.pathname.split('/').filter(Boolean);
    const id = segments[segments.length - 1];
    if (id && /^[a-zA-Z0-9_-]+$/.test(id)) {
      return id;
    }
  } catch {
    if (/^[a-zA-Z0-9_-]+$/.test(value)) {
      return value;
    }
  }

  return 'xqpbkrez';
}

function sanitizeInput(value: string, maxLength: number, allowNewlines = false): string {
  const cleaned = allowNewlines
    ? value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    : value.replace(/[\u0000-\u001F\u007F]/g, ' ').replace(/\s+/g, ' ');
  return cleaned.trim().slice(0, maxLength);
}

export function ContactSection({
  selectedEventType,
  selectedService = '',
  selectedMascot = '',
  onClearExternalSelections,
}: ContactSectionProps) {
  const formspreeId = extractFormspreeFormId(import.meta.env.VITE_FORMSPREE_ENDPOINT);
  const [formspreeState, submitToFormspree, resetFormspree] =
    useForm<EnquirySubmissionPayload>(formspreeId);

  const [formState, setFormState] = useState<FormState>({
    name: '',
    phone: '',
    eventType: selectedEventType || '',
    eventDate: '',
    eventLocation: '',
    selectedMascot: selectedMascot || '',
    message: '',
    _gotcha: '',
  });
  const [activeServiceContext, setActiveServiceContext] = useState<string>(
    selectedService || ''
  );
  const [errors, setErrors] = useState<FormErrors>({});
  const [clientError, setClientError] = useState<string>('');

  const isSubmittingRef = useRef(false);
  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const phoneInputRef = useRef<HTMLInputElement | null>(null);
  const eventTypeSelectRef = useRef<HTMLSelectElement | null>(null);

  // Reset form fields ONLY after Formspree confirms successful submission
  useEffect(() => {
    if (!formspreeState.succeeded) return;

    setFormState({
      name: '',
      phone: '',
      eventType: '',
      eventDate: '',
      eventLocation: '',
      selectedMascot: '',
      message: '',
      _gotcha: '',
    });
    setActiveServiceContext('');
    setErrors({});
    setClientError('');
    onClearExternalSelections?.();
  }, [formspreeState.succeeded, onClearExternalSelections]);

  useEffect(() => {
    if (selectedEventType) {
      setFormState((prev) => ({ ...prev, eventType: selectedEventType }));
      setErrors((prev) => ({ ...prev, eventType: undefined }));
      if (formspreeState.succeeded) {
        resetFormspree();
      }
    }
  }, [selectedEventType, formspreeState.succeeded, resetFormspree]);

  useEffect(() => {
    if (selectedService) {
      setActiveServiceContext(selectedService);
      if (formspreeState.succeeded) {
        resetFormspree();
      }
    }
  }, [selectedService, formspreeState.succeeded, resetFormspree]);

  useEffect(() => {
    if (selectedMascot) {
      setFormState((prev) => ({ ...prev, selectedMascot }));
      if (formspreeState.succeeded) {
        resetFormspree();
      }
    }
  }, [selectedMascot, formspreeState.succeeded, resetFormspree]);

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
    if (clientError) {
      setClientError('');
    }
    if (formspreeState.succeeded) {
      resetFormspree();
    }
  };

  const validateForm = (): FormErrors => {
    const nextErrors: FormErrors = {};
    const cleanName = sanitizeInput(formState.name, 120);
    if (!cleanName) {
      nextErrors.name = 'Please enter your full name.';
    } else if (cleanName.length < 2) {
      nextErrors.name = 'Name must be at least 2 characters.';
    }

    const cleanedPhone = formState.phone.replace(/[\s()-]/g, '');
    if (!cleanedPhone) {
      nextErrors.phone = 'Please enter your phone number.';
    } else if (!/^\+?[0-9]{10,15}$/.test(cleanedPhone)) {
      nextErrors.phone =
        'Please enter a valid 10-digit phone number (with optional country code).';
    }

    if (!formState.eventType) {
      nextErrors.eventType = 'Please choose an event type.';
    }

    return nextErrors;
  };

  const focusFirstError = (nextErrors: FormErrors) => {
    if (nextErrors.name) {
      nameInputRef.current?.focus();
    } else if (nextErrors.phone) {
      phoneInputRef.current?.focus();
    } else if (nextErrors.eventType) {
      eventTypeSelectRef.current?.focus();
    }
  };

  const submitEnquiry = async () => {
    if (isSubmittingRef.current || formspreeState.submitting) return;

    const nextErrors = validateForm();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setClientError('');
      focusFirstError(nextErrors);
      return;
    }

    setErrors({});
    setClientError('');

    // Honeypot check: block automated bot submissions
    if (formState._gotcha.trim().length > 0) {
      setClientError(
        'Submission blocked by spam protection. Please refresh and try again.'
      );
      return;
    }

    const sanitizedName = sanitizeInput(formState.name, 120);
    const sanitizedPhone = sanitizeInput(formState.phone, 24);
    const sanitizedEventType = sanitizeInput(formState.eventType, 100);
    const sanitizedEventDate = sanitizeInput(formState.eventDate, 32);
    const sanitizedLocation = sanitizeInput(formState.eventLocation, 160);
    const sanitizedService = sanitizeInput(activeServiceContext, 100);
    const sanitizedMascot = sanitizeInput(formState.selectedMascot, 100);
    const sanitizedMessage = sanitizeInput(formState.message, 2000, true);

    const payload: EnquirySubmissionPayload = {
      _subject: `New Event Enquiry: ${sanitizedEventType} — ${sanitizedName}`,
      name: sanitizedName,
      phone: sanitizedPhone,
      eventType: sanitizedEventType,
      eventDate: sanitizedEventDate || 'Not specified',
      eventLocation: sanitizedLocation || 'Not specified',
      message: sanitizedMessage || 'No additional message provided',
      _gotcha: '',
    };

    if (sanitizedService) {
      payload.selectedService = sanitizedService;
    }

    if (sanitizedMascot) {
      payload.selectedMascot = sanitizedMascot;
    }

    isSubmittingRef.current = true;
    try {
      await submitToFormspree(payload);
    } catch {
      setClientError(
        'Unable to reach the email service right now. Please check your connection and try again.'
      );
    } finally {
      isSubmittingRef.current = false;
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void submitEnquiry();
  };

  const handleClearSelectionContext = () => {
    setActiveServiceContext('');
    setFormState((prev) => ({ ...prev, selectedMascot: '' }));
    onClearExternalSelections?.();
  };

  const isSubmitting = formspreeState.submitting;
  const hasProviderError = Boolean(formspreeState.errors);
  const hasSubmissionError = Boolean(clientError) || hasProviderError;
  const hasSelectionContext = Boolean(
    activeServiceContext || formState.selectedMascot
  );

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Location, Business Email & Contact Placeholders */}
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
              Share your celebration details below to send an event enquiry for mascot dance performances and character appearances.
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
                <Mail
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#EA580C]"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-sm font-semibold text-[#2E1065]">
                    Email
                  </h3>
                  <a
                    href={`mailto:${CONTACT_PLACEHOLDERS.businessEmail}`}
                    className="mt-0.5 inline-block text-sm font-medium text-[#4C1D95] underline decoration-[#4C1D95]/30 underline-offset-4 transition-colors hover:text-[#EA580C] hover:decoration-[#EA580C]"
                  >
                    {CONTACT_PLACEHOLDERS.businessEmail}
                  </a>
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

          {/* Right Column: Formspree React Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#2E1065]/12 bg-[#FAF8FF] p-6 sm:p-8">
              {/* Selected Service / Mascot Context Summary */}
              {hasSelectionContext && (
                <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-[#2E1065]/10 pb-4 text-xs text-[#4A3A63] sm:text-sm">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    {activeServiceContext && (
                      <span>
                        <span className="font-semibold text-[#2E1065]">
                          Selected Service:
                        </span>{' '}
                        {activeServiceContext}
                      </span>
                    )}
                    {activeServiceContext && formState.selectedMascot && (
                      <span aria-hidden="true" className="text-[#2E1065]/35">
                        ·
                      </span>
                    )}
                    {formState.selectedMascot && (
                      <span>
                        <span className="font-semibold text-[#2E1065]">
                          Selected Mascot:
                        </span>{' '}
                        {formState.selectedMascot}
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={handleClearSelectionContext}
                    disabled={isSubmitting}
                    className="text-xs font-semibold text-[#EA580C] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C] disabled:opacity-50"
                  >
                    Clear selection
                  </button>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Honeypot spam protection field — hidden from human visitors & assistive tech */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
                >
                  <label htmlFor="enquiry-website-check">
                    Leave this field empty
                  </label>
                  <input
                    id="enquiry-website-check"
                    name="_gotcha"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={formState._gotcha}
                    onChange={handleChange}
                  />
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="enquiry-name"
                      className="block text-sm font-semibold text-[#2E1065]"
                    >
                      Full Name <span className="text-[#EA580C]">*</span>
                    </label>
                    <input
                      ref={nameInputRef}
                      id="enquiry-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      maxLength={120}
                      disabled={isSubmitting}
                      value={formState.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'enquiry-name-error' : undefined}
                      className="mt-1.5 block min-h-11 w-full rounded-xl border border-[#2E1065]/18 bg-white px-4 py-2.5 text-sm text-[#1E1033] placeholder:text-[#8E7FA6] transition-colors focus:border-[#EA580C] focus:outline-none focus:ring-2 focus:ring-[#EA580C]/20 disabled:cursor-not-allowed disabled:opacity-60"
                    />
                    {errors.name && (
                      <p
                        id="enquiry-name-error"
                        className="mt-1.5 text-xs font-medium text-[#C2410C]"
                      >
                        {errors.name}
                      </p>
                    )}
                    <ValidationError
                      prefix="Name"
                      field="name"
                      errors={formspreeState.errors}
                      className="mt-1.5 text-xs font-medium text-[#C2410C]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-phone"
                      className="block text-sm font-semibold text-[#2E1065]"
                    >
                      Phone Number <span className="text-[#EA580C]">*</span>
                    </label>
                    <input
                      ref={phoneInputRef}
                      id="enquiry-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      inputMode="tel"
                      required
                      maxLength={24}
                      disabled={isSubmitting}
                      value={formState.phone}
                      onChange={handleChange}
                      placeholder="e.g., 9876543210"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'enquiry-phone-error' : undefined}
                      className="mt-1.5 block min-h-11 w-full rounded-xl border border-[#2E1065]/18 bg-white px-4 py-2.5 text-sm text-[#1E1033] placeholder:text-[#8E7FA6] transition-colors focus:border-[#EA580C] focus:outline-none focus:ring-2 focus:ring-[#EA580C]/20 disabled:cursor-not-allowed disabled:opacity-60"
                    />
                    {errors.phone && (
                      <p
                        id="enquiry-phone-error"
                        className="mt-1.5 text-xs font-medium text-[#C2410C]"
                      >
                        {errors.phone}
                      </p>
                    )}
                    <ValidationError
                      prefix="Phone"
                      field="phone"
                      errors={formspreeState.errors}
                      className="mt-1.5 text-xs font-medium text-[#C2410C]"
                    />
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
                      ref={eventTypeSelectRef}
                      id="enquiry-event-type"
                      name="eventType"
                      required
                      disabled={isSubmitting}
                      value={formState.eventType}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.eventType)}
                      aria-describedby={
                        errors.eventType ? 'enquiry-event-type-error' : undefined
                      }
                      className="mt-1.5 block min-h-11 w-full rounded-xl border border-[#2E1065]/18 bg-white px-4 py-2.5 text-sm text-[#1E1033] transition-colors focus:border-[#EA580C] focus:outline-none focus:ring-2 focus:ring-[#EA580C]/20 disabled:cursor-not-allowed disabled:opacity-60"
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
                    <ValidationError
                      prefix="Event Type"
                      field="eventType"
                      errors={formspreeState.errors}
                      className="mt-1.5 text-xs font-medium text-[#C2410C]"
                    />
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
                      disabled={isSubmitting}
                      value={formState.eventDate}
                      onChange={handleChange}
                      className="mt-1.5 block min-h-11 w-full rounded-xl border border-[#2E1065]/18 bg-white px-4 py-2.5 text-sm text-[#1E1033] transition-colors focus:border-[#EA580C] focus:outline-none focus:ring-2 focus:ring-[#EA580C]/20 disabled:cursor-not-allowed disabled:opacity-60"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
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
                      maxLength={160}
                      disabled={isSubmitting}
                      value={formState.eventLocation}
                      onChange={handleChange}
                      placeholder="Venue or area (e.g., Kosi Kalan, Mathura)"
                      className="mt-1.5 block min-h-11 w-full rounded-xl border border-[#2E1065]/18 bg-white px-4 py-2.5 text-sm text-[#1E1033] placeholder:text-[#8E7FA6] transition-colors focus:border-[#EA580C] focus:outline-none focus:ring-2 focus:ring-[#EA580C]/20 disabled:cursor-not-allowed disabled:opacity-60"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-mascot"
                      className="block text-sm font-semibold text-[#2E1065]"
                    >
                      Preferred Mascot (Optional)
                    </label>
                    <select
                      id="enquiry-mascot"
                      name="selectedMascot"
                      disabled={isSubmitting}
                      value={formState.selectedMascot}
                      onChange={handleChange}
                      className="mt-1.5 block min-h-11 w-full rounded-xl border border-[#2E1065]/18 bg-white px-4 py-2.5 text-sm text-[#1E1033] transition-colors focus:border-[#EA580C] focus:outline-none focus:ring-2 focus:ring-[#EA580C]/20 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      <option value="">Any / Decide later</option>
                      {MASCOT_GALLERY_SLOTS.map((mascot) => (
                        <option key={mascot.id} value={mascot.name}>
                          {mascot.name}
                        </option>
                      ))}
                    </select>
                  </div>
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
                    maxLength={2000}
                    disabled={isSubmitting}
                    value={formState.message}
                    onChange={handleChange}
                    placeholder="Tell us about your event timing, preferred mascot characters, or any special requests."
                    className="mt-1.5 block w-full rounded-xl border border-[#2E1065]/18 bg-white px-4 py-3 text-sm text-[#1E1033] placeholder:text-[#8E7FA6] transition-colors focus:border-[#EA580C] focus:outline-none focus:ring-2 focus:ring-[#EA580C]/20 disabled:cursor-not-allowed disabled:opacity-60"
                  />
                  <ValidationError
                    prefix="Message"
                    field="message"
                    errors={formspreeState.errors}
                    className="mt-1.5 text-xs font-medium text-[#C2410C]"
                  />
                </div>

                {/* Mobile-Friendly Submit & Retry Actions */}
                <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    aria-busy={isSubmitting}
                    className="inline-flex min-h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#EA580C] px-7 py-3 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#C2410C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E1065] disabled:cursor-not-allowed disabled:opacity-75 sm:w-auto"
                  >
                    {isSubmitting && (
                      <Loader2
                        className="h-4 w-4 motion-safe:animate-spin"
                        aria-hidden="true"
                      />
                    )}
                    <span>{isSubmitting ? 'Sending...' : 'Send Enquiry'}</span>
                  </button>

                  {hasSubmissionError && !isSubmitting && (
                    <button
                      type="button"
                      onClick={() => void submitEnquiry()}
                      className="inline-flex min-h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#2E1065]/25 bg-white px-5 py-3 text-sm font-semibold text-[#2E1065] transition-colors duration-150 hover:bg-[#F3EEFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C] sm:w-auto"
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      <span>Retry</span>
                    </button>
                  )}
                </div>

                {/* Confirmed Success Banner */}
                {formspreeState.succeeded && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="flex items-start gap-3 rounded-2xl border border-[#15803D]/25 bg-[#F0FDF4] p-4 text-sm text-[#14532D]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#15803D]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-[#14532D]">
                        Enquiry sent successfully
                      </p>
                      <p className="mt-1 leading-relaxed text-[#166534]">
                        Thank you for reaching out to Nirbhay Masti Events. Your event enquiry has been delivered and our team will get back to you soon.
                      </p>
                    </div>
                  </div>
                )}

                {/* Delivery Error Banner (Preserves Form Data + Retry Option) */}
                {hasSubmissionError && !isSubmitting && (
                  <div
                    role="alert"
                    aria-live="assertive"
                    className="flex items-start gap-3 rounded-2xl border border-[#B91C1C]/25 bg-[#FEF2F2] p-4 text-sm text-[#7F1D1D]"
                  >
                    <AlertCircle
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#B91C1C]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-[#7F1D1D]">
                        Enquiry could not be sent
                      </p>
                      {clientError && (
                        <p className="mt-1 leading-relaxed text-[#991B1B]">
                          {clientError}
                        </p>
                      )}
                      <ValidationError
                        errors={formspreeState.errors}
                        className="mt-1 leading-relaxed text-[#991B1B]"
                      />
                      <p className="mt-1.5 leading-relaxed text-[#991B1B]">
                        Your entered details have been kept above—click Retry to try again, or email us directly at{' '}
                        <a
                          href={`mailto:${CONTACT_PLACEHOLDERS.businessEmail}`}
                          className="font-semibold underline underline-offset-2"
                        >
                          {CONTACT_PLACEHOLDERS.businessEmail}
                        </a>
                        .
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
