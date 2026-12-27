import { useEffect } from 'react';
import { ContactSection } from '../components/ContactSection';

export function ContactPage() {
  useEffect(() => {
    document.title = 'Contact Us — DigiWeb Solutions';
    window.scrollTo({ top: 0 });
  }, []);

  return (
    <div className="pt-20">
      <section className="bg-[#F7F4EE] bg-brand-grid-cream py-16 text-[#14213D] sm:py-22">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono-tech text-xs text-[#FF5A1F]">
              <span className="h-2 w-2 rounded-[2px] bg-[#FF5A1F]" aria-hidden="true" />
              <span>Contact DigiWeb Solutions</span>
            </div>
            <h1 className="mt-4 font-display text-[clamp(2.4rem,5vw,4.3rem)] font-bold leading-[1.04] tracking-[-0.03em]">
              Let&apos;s build your next campaign or website.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#3a455e] sm:text-lg">
              Reach out by form, email, phone, Business WhatsApp, or Instagram. All form
              submissions are saved to our database and sent straight to our team inbox.
            </p>
          </div>
        </div>
      </section>

      <ContactSection
        sourcePage="contact-page"
        heading="Send us a project brief."
        intro="Tell us what you want to grow or build. We reply via email, phone, or WhatsApp."
      />
    </div>
  );
}
