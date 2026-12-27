import { Link } from 'react-router-dom';
import { Mail, Phone, MessageCircle, Instagram } from 'lucide-react';
import { SITE_CONFIG } from '../data/site';
import { BrandLockup } from './BrandMark';

export function Footer() {
  const { email, phoneDisplay, phoneHref, whatsappDisplay, whatsappHref, instagramHandle, instagramUrl } =
    SITE_CONFIG.contact;

  return (
    <footer className="bg-[#14213D] py-16 text-white">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <BrandLockup tone="dark" size="md" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/70">
              {SITE_CONFIG.tagline}. In-house digital marketing, creative video, Reels, SEO, paid
              ads, full-stack web builds, and AI automation.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-semibold text-[#FF5A1F]">Pages</h3>
            <nav className="mt-4 flex flex-col gap-2.5" aria-label="Footer navigation">
              <Link to="/" className="text-sm text-white/75 transition-colors hover:text-white">
                Home
              </Link>
              <Link
                to="/about"
                className="text-sm text-white/75 transition-colors hover:text-white"
              >
                About Us
              </Link>
              <Link
                to="/testimonials"
                className="text-sm text-white/75 transition-colors hover:text-white"
              >
                Testimonials
              </Link>
              <Link
                to="/contact"
                className="text-sm text-white/75 transition-colors hover:text-white"
              >
                Contact Us
              </Link>
            </nav>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-display text-sm font-semibold text-[#FF5A1F]">Direct Contact</h3>
            <ul className="mt-4 space-y-3 text-sm text-white/80">
              <li>
                <a
                  href={`mailto:${email}`}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#FF5A1F]"
                >
                  <Mail className="h-4 w-4 text-[#FF5A1F]" aria-hidden="true" />
                  <span>{email}</span>
                </a>
              </li>
              <li>
                <a
                  href={phoneHref}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#FF5A1F]"
                >
                  <Phone className="h-4 w-4 text-[#FF5A1F]" aria-hidden="true" />
                  <span>Call: {phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#FF5A1F]"
                >
                  <MessageCircle className="h-4 w-4 text-[#FF5A1F]" aria-hidden="true" />
                  <span>WhatsApp: {whatsappDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#FF5A1F]"
                >
                  <Instagram className="h-4 w-4 text-[#FF5A1F]" aria-hidden="true" />
                  <span>Instagram: {instagramHandle}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-white/12 pt-6 text-xs text-white/55 sm:flex-row sm:items-center">
          <p>
            © {SITE_CONFIG.year} {SITE_CONFIG.companyName}. All rights reserved.
          </p>
          <p>Team Digital (4) & Team Developer (6) — 9 specialists under one brand.</p>
        </div>
      </div>
    </footer>
  );
}
