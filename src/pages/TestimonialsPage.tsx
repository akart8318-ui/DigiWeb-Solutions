import { useEffect, useState, type FormEvent } from 'react';
import { Check, Loader2, Quote, Star } from 'lucide-react';
import { SERVICE_OPTIONS } from '../data/site';

interface ApprovedTestimonial {
  id: number;
  client_name: string;
  business_name: string | null;
  service_used: string;
  rating: number;
  quote: string;
  created_at: string;
}

const SAMPLE_SLOTS = [
  {
    label: 'Client Slot 01',
    service: 'Digital Marketing & Meta Ads',
    note: 'Reserved for a verified client review covering campaign planning, Meta Ads, or Google Ads.',
  },
  {
    label: 'Client Slot 02',
    service: 'Video, Reels & Creative Design',
    note: 'Reserved for a verified client review covering video shooting, editing, Reels, or brand graphics.',
  },
  {
    label: 'Client Slot 03',
    service: 'Full-Stack Website & AI Integration',
    note: 'Reserved for a verified client review covering website development, database setup, or AI automation.',
  },
];

export function TestimonialsPage() {
  const [testimonials, setTestimonials] = useState<ApprovedTestimonial[]>([]);
  const [loading, setLoading] = useState(true);

  // Submission form state
  const [clientName, setClientName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [serviceUsed, setServiceUsed] = useState(SERVICE_OPTIONS[0]);
  const [rating, setRating] = useState(5);
  const [quote, setQuote] = useState('');
  const [website, setWebsite] = useState(''); // honeypot field for bots
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);

  useEffect(() => {
    document.title = 'Testimonials — DigiWeb Solutions';
    window.scrollTo({ top: 0 });

    let cancelled = false;
    fetch('/api/testimonials')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && data?.ok && Array.isArray(data.testimonials)) {
          setTestimonials(data.testimonials);
        }
      })
      .catch(() => {
        // Preview mode without Worker/D1 — keep honest sample slots visible
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const handleReviewSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!clientName.trim()) {
      setError('Enter your name.');
      return;
    }
    if (quote.trim().length < 15) {
      setError('Write at least 15 characters about working with DigiWeb Solutions.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/testimonials', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          clientName: clientName.trim(),
          businessName: businessName.trim(),
          serviceUsed,
          rating,
          quote: quote.trim(),
          website,
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as { ok?: boolean };
        if (data.ok) {
          setSubmittedMessage(
            'Thank you! Your review is saved and pending approval before appearing publicly.'
          );
          setClientName('');
          setBusinessName('');
          setQuote('');
          setWebsite('');
          setRating(5);
          setSubmitting(false);
          return;
        }
      }
      setError('Could not save your review right now. Please connect Cloudflare D1 or message us directly.');
    } catch {
      setError('Review submission requires the live Cloudflare D1 backend.');
    }
    setSubmitting(false);
  };

  return (
    <div className="pt-20">
      <section className="bg-[#F7F4EE] bg-brand-grid-cream py-20 text-[#14213D] sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono-tech text-xs text-[#FF5A1F]">
              <span className="h-2 w-2 rounded-[2px] bg-[#FF5A1F]" aria-hidden="true" />
              <span>Client Feedback</span>
            </div>
            <h1 className="mt-4 font-display text-[clamp(2.4rem,5vw,4.3rem)] font-bold leading-[1.04] tracking-[-0.03em]">
              Testimonials.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#3a455e] sm:text-lg">
              We publish only real client reviews approved from our database—no fabricated
              quotes or invented ratings.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 text-[#14213D] sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          {loading ? (
            <div className="flex items-center gap-3 text-sm text-[#4a5568]">
              <Loader2 className="h-4 w-4 animate-spin text-[#FF5A1F]" />
              <span>Loading verified reviews...</span>
            </div>
          ) : testimonials.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {testimonials.map((t) => (
                <article
                  key={t.id}
                  className="flex flex-col justify-between rounded-3xl border border-[#14213D]/10 bg-[#F7F4EE]/70 p-7"
                >
                  <div>
                    <div className="flex items-center gap-1" aria-label={`${t.rating} out of 5 stars`}>
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < t.rating
                              ? 'fill-[#FF5A1F] text-[#FF5A1F]'
                              : 'text-[#14213D]/20'
                          }`}
                        />
                      ))}
                    </div>
                    <p className="mt-5 text-base leading-relaxed text-[#14213D]">“{t.quote}”</p>
                  </div>
                  <div className="mt-6 border-t border-[#14213D]/10 pt-4">
                    <p className="font-display font-bold text-[#14213D]">{t.client_name}</p>
                    <p className="text-xs text-[#4a5568]">
                      {[t.business_name, t.service_used].filter(Boolean).join(' • ')}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {SAMPLE_SLOTS.map((slot) => (
                <article
                  key={slot.label}
                  className="flex flex-col justify-between rounded-3xl border border-dashed border-[#14213D]/20 bg-[#F7F4EE]/60 p-7"
                >
                  <div>
                    <Quote className="h-6 w-6 text-[#FF5A1F]" aria-hidden="true" />
                    <p className="mt-4 font-mono-tech text-xs text-[#FF5A1F]">{slot.label}</p>
                    <h2 className="mt-2 font-display text-xl font-bold text-[#14213D]">
                      {slot.service}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#4a5568]">{slot.note}</p>
                  </div>
                  <p className="mt-6 border-t border-[#14213D]/10 pt-4 text-xs text-[#4a5568]">
                    Approved client reviews appear here automatically.
                  </p>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Working Review Submission Form (saves with status='pending' to Cloudflare D1) */}
      <section className="bg-[#F7F4EE] py-20 text-[#14213D] sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 font-mono-tech text-xs text-[#FF5A1F]">
              <span className="h-2 w-2 rounded-[2px] bg-[#FF5A1F]" aria-hidden="true" />
              <span>Worked With Us?</span>
            </div>
            <h2 className="mt-3 font-display text-[clamp(1.9rem,3.6vw,3rem)] font-bold leading-[1.08] tracking-[-0.03em]">
              Share your experience.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#4a5568] sm:text-base">
              New reviews are stored in our database for manual approval before appearing on
              this page.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#14213D]/8 bg-white p-7 sm:p-9">
              {submittedMessage ? (
                <div className="flex items-start gap-3 text-[#15803D]">
                  <Check className="mt-0.5 h-5 w-5 shrink-0" />
                  <div>
                    <p className="font-display text-lg font-bold text-[#14213D]">
                      Review received
                    </p>
                    <p className="mt-1 text-sm text-[#4a5568]">{submittedMessage}</p>
                    <button
                      type="button"
                      onClick={() => setSubmittedMessage(null)}
                      className="mt-5 rounded-full bg-[#14213D] px-5 py-2.5 font-display text-xs font-semibold text-white hover:bg-[#FF5A1F]"
                    >
                      Submit Another Review
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleReviewSubmit} className="space-y-5" noValidate>
                  {/* Hidden honeypot field to deter automated spam bots */}
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="rev-website">Website</label>
                    <input
                      id="rev-website"
                      type="text"
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                    />
                  </div>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="rev-name" className="block font-display text-sm font-semibold">
                        Your name *
                      </label>
                      <input
                        id="rev-name"
                        type="text"
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        placeholder="Your full name"
                        className="mt-2 w-full rounded-xl border border-[#14213D]/12 bg-[#F7F4EE]/60 px-4 py-3 text-sm focus:border-[#FF5A1F] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="rev-biz" className="block font-display text-sm font-semibold">
                        Company / Brand (optional)
                      </label>
                      <input
                        id="rev-biz"
                        type="text"
                        value={businessName}
                        onChange={(e) => setBusinessName(e.target.value)}
                        placeholder="Business name"
                        className="mt-2 w-full rounded-xl border border-[#14213D]/12 bg-[#F7F4EE]/60 px-4 py-3 text-sm focus:border-[#FF5A1F] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="rev-service" className="block font-display text-sm font-semibold">
                        Service used
                      </label>
                      <select
                        id="rev-service"
                        value={serviceUsed}
                        onChange={(e) => setServiceUsed(e.target.value)}
                        className="mt-2 w-full rounded-xl border border-[#14213D]/12 bg-[#F7F4EE]/60 px-4 py-3 text-sm focus:border-[#FF5A1F] focus:outline-none"
                      >
                        {SERVICE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <span className="block font-display text-sm font-semibold">Rating</span>
                      <div className="mt-2 flex items-center gap-2 py-2">
                        {[1, 2, 3, 4, 5].map((n) => (
                          <button
                            key={n}
                            type="button"
                            onClick={() => setRating(n)}
                            aria-label={`Rate ${n} out of 5`}
                            className="p-1"
                          >
                            <Star
                              className={`h-6 w-6 transition-colors ${
                                n <= rating
                                  ? 'fill-[#FF5A1F] text-[#FF5A1F]'
                                  : 'text-[#14213D]/20'
                              }`}
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="rev-quote" className="block font-display text-sm font-semibold">
                      Your review *
                    </label>
                    <textarea
                      id="rev-quote"
                      rows={4}
                      value={quote}
                      onChange={(e) => setQuote(e.target.value)}
                      placeholder="How did working with DigiWeb Solutions go?"
                      className="mt-2 w-full rounded-xl border border-[#14213D]/12 bg-[#F7F4EE]/60 px-4 py-3 text-sm focus:border-[#FF5A1F] focus:outline-none"
                    />
                  </div>

                  {error && (
                    <p className="text-xs font-medium text-[#e24610]" role="alert">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 rounded-full bg-[#FF5A1F] px-7 py-3.5 font-display text-sm font-semibold text-white transition-colors hover:bg-[#e24610] disabled:opacity-65"
                  >
                    {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                    <span>{submitting ? 'Submitting...' : 'Submit Review'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
