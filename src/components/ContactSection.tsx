import { useState, type FormEvent } from 'react';
import { Check, Copy, Instagram, Loader2, Mail, MessageCircle, Phone } from 'lucide-react';
import { SERVICE_OPTIONS, SITE_CONFIG } from '../data/site';

interface FormErrors {
  name?: string;
  contact?: string;
  email?: string;
}

interface SubmitResult {
  id: number | null;
  saved: boolean;
  emailSent: boolean;
  fallback: boolean;
  summary: string;
}

interface ContactSectionProps {
  sourcePage?: string;
  heading?: string;
  intro?: string;
}

export function ContactSection({
  sourcePage = 'home',
  heading = 'Plan your next campaign or website.',
  intro = 'Fill out your brief below. Every inquiry is stored in our database and forwarded to digiwebsolutions9@gmail.com so our team can respond promptly.',
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(SERVICE_OPTIONS[0]);
  const [details, setDetails] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<SubmitResult | null>(null);
  const [copied, setCopied] = useState(false);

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

    const summary = [
      `Inquiry for ${SITE_CONFIG.companyName}`,
      `Name: ${name.trim()}`,
      `Email: ${email.trim() || '(not provided)'}`,
      `Phone: ${phone.trim() || '(not provided)'}`,
      `Service: ${service}`,
      details.trim() ? `Project details: ${details.trim()}` : 'Project details: (none added)',
    ].join('\n');

    setSubmitting(true);
    setCopied(false);

    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          service,
          details: details.trim(),
          sourcePage,
        }),
      });

      if (response.ok) {
        const data = (await response.json()) as {
          ok?: boolean;
          id?: number | null;
          saved?: boolean;
          emailSent?: boolean;
        };
        if (data.ok) {
          setResult({
            id: data.id ?? null,
            saved: Boolean(data.saved),
            emailSent: Boolean(data.emailSent),
            fallback: false,
            summary,
          });
          setSubmitting(false);
          return;
        }
      }
    } catch {
      // Fallback gracefully if API/Worker isn't reachable (e.g., local Vite preview)
    }

    setResult({
      id: null,
      saved: false,
      emailSent: false,
      fallback: true,
      summary,
    });
    setSubmitting(false);
  };

  const handleCopy = async () => {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result.summary);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const mailtoUrl = result
    ? `mailto:${companyEmail}?subject=${encodeURIComponent(
        `New Inquiry: ${name.trim()} — ${service}`
      )}&body=${encodeURIComponent(result.summary)}`
    : `mailto:${companyEmail}`;

  const whatsappBriefUrl = result
    ? `https://wa.me/91${SITE_CONFIG.contact.whatsapp}?text=${encodeURIComponent(result.summary)}`
    : whatsappHref;

  return (
    <section id="contact" className="bg-[#FFFFFF] py-24 text-[#14213D] sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left column — Real Contact Details */}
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
                className="group flex items-start gap-3.5 rounded-2xl p-2 -mx-2 transition-colors hover:bg-[#F7F4EE]"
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
                className="group flex items-start gap-3.5 rounded-2xl p-2 -mx-2 transition-colors hover:bg-[#F7F4EE]"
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
                rel="noreferrer"
                className="group flex items-start gap-3.5 rounded-2xl p-2 -mx-2 transition-colors hover:bg-[#F7F4EE]"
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
                rel="noreferrer"
                className="group flex items-start gap-3.5 rounded-2xl p-2 -mx-2 transition-colors hover:bg-[#F7F4EE]"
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

          {/* Right inquiry card on Warm Cream */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#14213D]/8 bg-[#F7F4EE] p-7 text-[#14213D] sm:p-10">
              {result ? (
                <div>
                  <div
                    className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-display text-sm font-semibold ${
                      result.saved
                        ? 'bg-[#E9F9EE] text-[#15803D]'
                        : 'bg-[#FF5A1F]/14 text-[#e24610]'
                    }`}
                  >
                    <Check className="h-4 w-4" />
                    <span>
                      {result.saved
                        ? result.emailSent
                          ? `Inquiry #${result.id ?? ''} saved & emailed`
                          : `Inquiry #${result.id ?? ''} saved to database`
                        : 'Send directly via WhatsApp or Email'}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-bold">
                    {result.saved
                      ? result.emailSent
                        ? 'Thank you! Your inquiry has been received.'
                        : 'Your inquiry is safely stored in our database.'
                      : 'The database endpoint is not connected on this preview.'}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[#4a5568]">
                    {result.saved
                      ? result.emailSent
                        ? `We saved your brief and sent a copy straight to ${companyEmail}. You can also message us on WhatsApp for a faster reply.`
                        : `Your inquiry is saved in Cloudflare D1. To also send an instant copy directly to ${companyEmail}, tap Email or WhatsApp below (direct auto-email activates once RESEND_API_KEY is added to Cloudflare).`
                      : `Your brief is ready below—tap Send on WhatsApp or Open in Email to deliver it immediately to ${companyEmail}.`}
                  </p>

                  <pre className="mt-5 overflow-x-auto rounded-2xl bg-[#14213D] p-5 font-mono-tech text-xs leading-relaxed text-[#F7F4EE]">
                    {result.summary}
                  </pre>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={whatsappBriefUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#15803D] px-5 py-3 font-display text-sm font-semibold text-white transition-colors hover:bg-[#166534]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Send on WhatsApp</span>
                    </a>
                    <a
                      href={mailtoUrl}
                      className="inline-flex items-center gap-2 rounded-full bg-[#FF5A1F] px-5 py-3 font-display text-sm font-semibold text-white transition-colors hover:bg-[#e24610]"
                    >
                      <Mail className="h-4 w-4" />
                      <span>Open in Email</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center gap-2 rounded-full border border-[#14213D]/20 bg-white px-5 py-3 font-display text-sm font-semibold text-[#14213D] hover:bg-[#ece6da]"
                    >
                      {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                      <span>{copied ? 'Copied' : 'Copy Brief'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setResult(null)}
                      className="rounded-full px-4 py-3 font-display text-sm font-medium text-[#4a5568] hover:text-[#14213D]"
                    >
                      Submit Another
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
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

                  <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FF5A1F] px-7 py-3.5 font-display text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#e24610] disabled:opacity-65"
                    >
                      {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                      <span>{submitting ? 'Sending...' : 'Submit Inquiry'}</span>
                    </button>
                    <p className="text-xs text-[#4a5568]">
                      Saves to D1 database & notifies {companyEmail}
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
