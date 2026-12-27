import { useState, type FormEvent } from 'react';
import { Check, Instagram, Loader2, Mail, MessageCircle, Phone } from 'lucide-react';
import { SERVICE_OPTIONS, SITE_CONFIG } from '../data/site';

interface FormErrors {
  name?: string;
  contact?: string;
  email?: string;
}

interface ContactSectionProps {
  sourcePage?: string;
  heading?: string;
  intro?: string;
}

export function ContactSection({
  sourcePage = 'home',
  heading = 'Plan your next campaign or website.',
  intro = 'Share a few details about your goals and our team will reply promptly by email, phone, or WhatsApp.',
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(SERVICE_OPTIONS[0]);
  const [details, setDetails] = useState('');
  const [website, setWebsite] = useState(''); // honeypot field for bots
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedName, setSubmittedName] = useState<string | null>(null);
  const [whatsappFollowUp, setWhatsappFollowUp] = useState<string | null>(null);

  const {
    email: companyEmail,
    phoneDisplay,
    phoneHref,
    whatsappDisplay,
    whatsappHref,
    instagramHandle,
    instagramUrl,
  } = SITE_CONFIG.contact;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    const nextErrors: FormErrors = {};

    if (!name.trim()) {
      nextErrors.name = 'Enter your name so we know who to reply to.';
    }
    if (!email.trim() && !phone.trim()) {
      nextErrors.contact = 'Enter either an email address or a phone number.';
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanPhone = phone.trim();
    const cleanDetails = details.trim();

    const whatsappText = [
      `Hi DigiWeb Solutions! I just submitted an inquiry.`,
      `Name: ${cleanName}`,
      `Service: ${service}`,
      cleanDetails ? `Details: ${cleanDetails}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    setSubmitting(true);

    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          phone: cleanPhone,
          service,
          details: cleanDetails,
          sourcePage,
          website,
        }),
      });

      if (response.ok) {
        const data = (await response.json()) as { ok?: boolean };
        if (data.ok) {
          setSubmittedName(cleanName);
          setWhatsappFollowUp(
            `https://wa.me/91${SITE_CONFIG.contact.whatsapp}?text=${encodeURIComponent(whatsappText)}`
          );
          setName('');
          setEmail('');
          setPhone('');
          setDetails('');
          setWebsite('');
          setService(SERVICE_OPTIONS[0]);
          setSubmitting(false);
          return;
        }
      }
      setSubmitError(
        `We could not send your inquiry right now. Please message us on WhatsApp or email ${companyEmail}.`
      );
    } catch {
      setSubmitError(
        `Unable to reach the server right now. Please message us on WhatsApp or email ${companyEmail}.`
      );
    }

    setSubmitting(false);
  };

  return (
    <section id="contact" className="bg-[#FFFFFF] py-24 text-[#14213D] sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left column — Direct Contact Details */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 font-mono-tech text-xs text-[#FF5A1F]">
              <span className="h-2 w-2 rounded-[2px] bg-[#FF5A1F]" aria-hidden="true" />
              <span>Get In Touch</span>
            </div>
            <h2 className="mt-3 font-display text-[clamp(2.1rem,4.4vw,3.5rem)] font-bold leading-[1.06] tracking-[-0.03em]">
              {heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4a5568]">{intro}</p>

            <div className="mt-10 space-y-5 border-t border-[#14213D]/10 pt-8 text-sm">
              <a
                href={`mailto:${companyEmail}`}
                className="group -mx-2 flex items-start gap-3.5 rounded-2xl p-2 transition-colors hover:bg-[#F7F4EE]"
              >
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF1EB] text-[#FF5A1F] transition-colors group-hover:bg-[#FF5A1F] group-hover:text-white">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display font-semibold text-[#14213D]">Email</p>
                  <p className="mt-0.5 text-[#4a5568]">{companyEmail}</p>
                </div>
              </a>

              <a
                href={phoneHref}
                className="group -mx-2 flex items-start gap-3.5 rounded-2xl p-2 transition-colors hover:bg-[#F7F4EE]"
              >
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF1EB] text-[#FF5A1F] transition-colors group-hover:bg-[#FF5A1F] group-hover:text-white">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display font-semibold text-[#14213D]">Phone</p>
                  <p className="mt-0.5 text-[#4a5568]">{phoneDisplay}</p>
                </div>
              </a>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group -mx-2 flex items-start gap-3.5 rounded-2xl p-2 transition-colors hover:bg-[#F7F4EE]"
              >
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E9F9EE] text-[#15803D] transition-colors group-hover:bg-[#15803D] group-hover:text-white">
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display font-semibold text-[#14213D]">Business WhatsApp</p>
                  <p className="mt-0.5 text-[#4a5568]">{whatsappDisplay}</p>
                </div>
              </a>

              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group -mx-2 flex items-start gap-3.5 rounded-2xl p-2 transition-colors hover:bg-[#F7F4EE]"
              >
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FDF2F8] text-[#DB2777] transition-colors group-hover:bg-[#DB2777] group-hover:text-white">
                  <Instagram className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display font-semibold text-[#14213D]">Instagram</p>
                  <p className="mt-0.5 text-[#4a5568]">{instagramHandle}</p>
                </div>
              </a>
            </div>
          </div>

          {/* Right inquiry card */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#14213D]/8 bg-[#F7F4EE] p-7 text-[#14213D] sm:p-10">
              {submittedName ? (
                <div className="py-4">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E9F9EE] text-[#15803D]">
                    <Check className="h-6 w-6" aria-hidden="true" />
                  </span>

                  <h3 className="mt-6 font-display text-3xl font-bold tracking-tight text-[#14213D]">
                    Thank you, {submittedName}!
                  </h3>

                  <p className="mt-3 max-w-lg text-base leading-relaxed text-[#4a5568]">
                    We&apos;ve received your inquiry. Our team will review your project brief
                    and get back to you shortly by email, phone, or WhatsApp.
                  </p>

                  <div className="mt-8 flex flex-wrap gap-3">
                    {whatsappFollowUp && (
                      <a
                        href={whatsappFollowUp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#15803D] px-6 py-3 font-display text-sm font-semibold text-white transition-colors hover:bg-[#166534]"
                      >
                        <MessageCircle className="h-4 w-4" />
                        <span>Chat on WhatsApp</span>
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => setSubmittedName(null)}
                      className="rounded-full border border-[#14213D]/20 bg-white px-6 py-3 font-display text-sm font-semibold text-[#14213D] transition-colors hover:bg-[#ece6da]"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {/* Hidden honeypot field to deter automated spam bots */}
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor={`inquiry-website-${sourcePage}`}>Website</label>
                    <input
                      id={`inquiry-website-${sourcePage}`}
                      type="text"
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor={`inquiry-name-${sourcePage}`}
                      className="block font-display text-sm font-semibold text-[#14213D]"
                    >
                      Your name *
                    </label>
                    <input
                      id={`inquiry-name-${sourcePage}`}
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="e.g. Rohan Mehta"
                      className="mt-2 w-full rounded-xl border border-[#14213D]/12 bg-white px-4 py-3 text-sm text-[#14213D] placeholder:text-[#7c879d] focus:border-[#FF5A1F] focus:outline-none"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs font-medium text-[#e24610]" role="alert">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor={`inquiry-email-${sourcePage}`}
                        className="block font-display text-sm font-semibold text-[#14213D]"
                      >
                        Email address
                      </label>
                      <input
                        id={`inquiry-email-${sourcePage}`}
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email || errors.contact)
                            setErrors((prev) => ({
                              ...prev,
                              email: undefined,
                              contact: undefined,
                            }));
                        }}
                        placeholder="you@company.com"
                        className="mt-2 w-full rounded-xl border border-[#14213D]/12 bg-white px-4 py-3 text-sm text-[#14213D] placeholder:text-[#7c879d] focus:border-[#FF5A1F] focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs font-medium text-[#e24610]" role="alert">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor={`inquiry-phone-${sourcePage}`}
                        className="block font-display text-sm font-semibold text-[#14213D]"
                      >
                        Phone / WhatsApp
                      </label>
                      <input
                        id={`inquiry-phone-${sourcePage}`}
                        type="tel"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errors.contact)
                            setErrors((prev) => ({ ...prev, contact: undefined }));
                        }}
                        placeholder="+91 XXXXX XXXXX"
                        className="mt-2 w-full rounded-xl border border-[#14213D]/12 bg-white px-4 py-3 text-sm text-[#14213D] placeholder:text-[#7c879d] focus:border-[#FF5A1F] focus:outline-none"
                      />
                    </div>
                  </div>
                  {errors.contact && (
                    <p className="-mt-2 text-xs font-medium text-[#e24610]" role="alert">
                      {errors.contact}
                    </p>
                  )}

                  <div>
                    <label
                      htmlFor={`inquiry-service-${sourcePage}`}
                      className="block font-display text-sm font-semibold text-[#14213D]"
                    >
                      What do you need?
                    </label>
                    <select
                      id={`inquiry-service-${sourcePage}`}
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-[#14213D]/12 bg-white px-4 py-3 text-sm text-[#14213D] focus:border-[#FF5A1F] focus:outline-none"
                    >
                      {SERVICE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor={`inquiry-details-${sourcePage}`}
                      className="block font-display text-sm font-semibold text-[#14213D]"
                    >
                      Project details (optional)
                    </label>
                    <textarea
                      id={`inquiry-details-${sourcePage}`}
                      rows={4}
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder="Ad platforms, Reels goals, SEO targets, or website requirements..."
                      className="mt-2 w-full resize-y rounded-xl border border-[#14213D]/12 bg-white px-4 py-3 text-sm text-[#14213D] placeholder:text-[#7c879d] focus:border-[#FF5A1F] focus:outline-none"
                    />
                  </div>

                  {submitError && (
                    <p className="text-xs font-medium text-[#e24610]" role="alert">
                      {submitError}
                    </p>
                  )}

                  <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FF5A1F] px-7 py-3.5 font-display text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#e24610] disabled:opacity-65"
                    >
                      {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                      <span>{submitting ? 'Sending...' : 'Send Inquiry'}</span>
                    </button>
                    <p className="text-xs text-[#4a5568]">
                      We respond by email, phone, or WhatsApp.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
