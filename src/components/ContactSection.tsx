import { useState, type FormEvent } from 'react';
import { Check, Copy, Mail, MapPin, Phone } from 'lucide-react';
import { SERVICE_OPTIONS, SITE_CONFIG } from '../data/site';

interface FormErrors {
  name?: string;
  contact?: string;
}

export function ContactSection() {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [service, setService] = useState(SERVICE_OPTIONS[0]);
  const [details, setDetails] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedDraft, setSubmittedDraft] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: FormErrors = {};

    if (!name.trim()) {
      nextErrors.name = 'Enter your name so we know who to reply to.';
    }
    if (!contact.trim()) {
      nextErrors.contact = 'Enter an email address or phone number.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const summary = [
      `Inquiry for ${SITE_CONFIG.companyName}`,
      `Name: ${name.trim()}`,
      `Contact: ${contact.trim()}`,
      `Service: ${service}`,
      details.trim() ? `Project details: ${details.trim()}` : 'Project details: (none added)',
    ].join('\n');

    setSubmittedDraft(summary);
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!submittedDraft) return;
    try {
      await navigator.clipboard.writeText(submittedDraft);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const { email, phone, location, socials } = SITE_CONFIG.contact;

  return (
    <section
      id="contact"
      className="bg-[#FFFFFF] py-24 text-[#14213D] sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left column */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 font-mono-tech text-xs text-[#FF5A1F]">
              <span className="h-2 w-2 rounded-[2px] bg-[#FF5A1F]" aria-hidden="true" />
              <span>Get In Touch</span>
            </div>
            <h2 className="mt-3 font-display text-[clamp(2.1rem,4.4vw,3.7rem)] font-bold leading-[1.06] tracking-[-0.03em]">
              Plan your next campaign or website.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4a5568]">
              Share your digital marketing goals, video/Reels needs, or full-stack web project.
              Update company email, phone, and address anytime in{' '}
              <code className="font-mono-tech text-xs text-[#FF5A1F]">src/data/site.ts</code>.
            </p>

            <div className="mt-10 space-y-5 border-t border-[#14213D]/10 pt-8 text-sm">
              <div className="flex items-start gap-3.5">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF1EB] text-[#FF5A1F]">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display font-semibold text-[#14213D]">Email</p>
                  <p className="mt-0.5 text-[#4a5568]">
                    {email ?? 'Company email — to be added'}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF1EB] text-[#FF5A1F]">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display font-semibold text-[#14213D]">Phone / WhatsApp</p>
                  <p className="mt-0.5 text-[#4a5568]">
                    {phone ?? 'Company phone / WhatsApp — to be added'}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF1EB] text-[#FF5A1F]">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display font-semibold text-[#14213D]">Location</p>
                  <p className="mt-0.5 text-[#4a5568]">
                    {location ?? 'Office location — to be added'}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {socials.map((s) =>
                s.url ? (
                  <a
                    key={s.label}
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full bg-[#F7F4EE] px-4 py-2 text-xs font-medium text-[#14213D] hover:bg-[#14213D] hover:text-white"
                  >
                    {s.label}
                  </a>
                ) : (
                  <span
                    key={s.label}
                    className="rounded-full border border-dashed border-[#14213D]/20 px-4 py-2 text-xs text-[#4a5568]"
                  >
                    {s.label} (link pending)
                  </span>
                )
              )}
            </div>
          </div>

          {/* Right inquiry card on Warm Cream */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#14213D]/8 bg-[#F7F4EE] p-7 text-[#14213D] sm:p-10">
              {submittedDraft ? (
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full bg-[#FF5A1F]/14 px-4 py-1.5 font-display text-sm font-semibold text-[#e24610]">
                    <Check className="h-4 w-4" />
                    <span>Inquiry draft prepared</span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-bold">
                    No email endpoint is connected yet.
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4a5568]">
                    Once you share your company email or backend endpoint, this button will send
                    inquiries directly. For now, copy your formatted brief below.
                  </p>

                  <pre className="mt-5 overflow-x-auto rounded-2xl bg-[#14213D] p-5 font-mono-tech text-xs leading-relaxed text-[#F7F4EE]">
                    {submittedDraft}
                  </pre>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center gap-2 rounded-full bg-[#FF5A1F] px-6 py-3 font-display text-sm font-semibold text-white transition-colors hover:bg-[#e24610]"
                    >
                      {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                      <span>{copied ? 'Copied Brief' : 'Copy Inquiry Summary'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setSubmittedDraft(null)}
                      className="rounded-full border border-[#14213D]/20 bg-white px-6 py-3 font-display text-sm font-semibold text-[#14213D] hover:bg-[#ece6da]"
                    >
                      Edit Brief
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div>
                    <label
                      htmlFor="inquiry-name"
                      className="block font-display text-sm font-semibold text-[#14213D]"
                    >
                      Your name
                    </label>
                    <input
                      id="inquiry-name"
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

                  <div>
                    <label
                      htmlFor="inquiry-contact"
                      className="block font-display text-sm font-semibold text-[#14213D]"
                    >
                      Email or phone number
                    </label>
                    <input
                      id="inquiry-contact"
                      type="text"
                      value={contact}
                      onChange={(e) => {
                        setContact(e.target.value);
                        if (errors.contact)
                          setErrors((prev) => ({ ...prev, contact: undefined }));
                      }}
                      placeholder="name@company.com or phone number"
                      className="mt-2 w-full rounded-xl border border-[#14213D]/12 bg-white px-4 py-3 text-sm text-[#14213D] placeholder:text-[#7c879d] focus:border-[#FF5A1F] focus:outline-none"
                    />
                    {errors.contact && (
                      <p className="mt-1.5 text-xs font-medium text-[#e24610]" role="alert">
                        {errors.contact}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-service"
                      className="block font-display text-sm font-semibold text-[#14213D]"
                    >
                      What do you need?
                    </label>
                    <select
                      id="inquiry-service"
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
                      htmlFor="inquiry-details"
                      className="block font-display text-sm font-semibold text-[#14213D]"
                    >
                      Project details (optional)
                    </label>
                    <textarea
                      id="inquiry-details"
                      rows={4}
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder="Ad platforms, Reels goals, SEO targets, or website requirements..."
                      className="mt-2 w-full resize-y rounded-xl border border-[#14213D]/12 bg-white px-4 py-3 text-sm text-[#14213D] placeholder:text-[#7c879d] focus:border-[#FF5A1F] focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="submit"
                      className="rounded-full bg-[#FF5A1F] px-7 py-3.5 font-display text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#e24610]"
                    >
                      Prepare Inquiry
                    </button>
                    <p className="text-xs text-[#4a5568]">
                      Draft mode until live email or API is connected.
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
