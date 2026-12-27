import { NAV_LINKS, SITE_CONFIG } from '../data/site';
import { BrandLockup } from './BrandMark';

export function Footer() {
  return (
    <footer className="bg-[#14213D] py-16 text-white">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <BrandLockup tone="dark" size="md" />
            <p className="mt-4 max-w-sm text-sm text-white/65">{SITE_CONFIG.tagline}</p>
          </div>

          <nav className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Footer navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-display text-sm text-white/75 transition-colors hover:text-[#FF5A1F]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="font-display text-sm font-semibold text-[#FF5A1F] transition-colors hover:text-white"
            >
              Contact
            </a>
          </nav>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/55 sm:flex-row sm:items-center">
          <p>
            © {SITE_CONFIG.year} {SITE_CONFIG.companyName}. All rights reserved.
          </p>
          <p>Team Digital (4) & Team Developer (6) — 9 specialists under one brand.</p>
        </div>
      </div>
    </footer>
  );
}
