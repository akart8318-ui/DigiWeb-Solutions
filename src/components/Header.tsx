import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, type NavLinkItem } from '../data/site';
import { BrandLockup } from './BrandMark';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const handleNavClick = (item: NavLinkItem) => {
    setMenuOpen(false);
    if (item.hash) {
      if (location.pathname !== '/') {
        navigate(`/#${item.hash}`);
      } else {
        const el = document.getElementById(item.hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }
      return;
    }
    navigate(item.to);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isActive = (item: NavLinkItem) => {
    if (item.hash) return location.pathname === '/' && location.hash === `#${item.hash}`;
    return location.pathname === item.to;
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || location.pathname !== '/'
          ? 'border-b border-[#14213D]/10 bg-[#F7F4EE]/95 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link
          to="/"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="DigiWeb Solutions home"
          className="shrink-0"
        >
          <BrandLockup tone="light" size="sm" />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <button
              key={link.label}
              type="button"
              onClick={() => handleNavClick(link)}
              className={`font-display text-sm font-medium transition-colors ${
                isActive(link)
                  ? 'text-[#FF5A1F]'
                  : 'text-[#14213D]/80 hover:text-[#FF5A1F]'
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            to="/contact"
            className="rounded-full bg-[#14213D] px-5 py-2.5 font-display text-sm font-semibold text-white transition-colors hover:bg-[#FF5A1F]"
          >
            Start a Campaign
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#14213D]/20 text-[#14213D] lg:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen && (
        <div
          id="mobile-nav"
          className="border-b border-[#14213D]/10 bg-[#F7F4EE]/98 px-5 pb-6 pt-3 backdrop-blur-xl lg:hidden"
        >
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <button
                key={link.label}
                type="button"
                onClick={() => handleNavClick(link)}
                className={`rounded-xl px-3 py-3 text-left font-display text-base font-medium transition-colors hover:bg-[#14213D]/5 hover:text-[#FF5A1F] ${
                  isActive(link) ? 'text-[#FF5A1F]' : 'text-[#14213D]'
                }`}
              >
                {link.label}
              </button>
            ))}
            <Link
              to="/contact"
              onClick={() => setMenuOpen(false)}
              className="mt-3 inline-flex items-center justify-center rounded-full bg-[#FF5A1F] px-5 py-3 font-display text-sm font-semibold text-white transition-colors hover:bg-[#e24610]"
            >
              Start a Campaign
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
