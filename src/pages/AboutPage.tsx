import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { COMPANY_VALUES, SITE_CONFIG, TEAM_MEMBERS } from '../data/site';
import { BrandMark } from '../components/BrandMark';
import { TeamSection } from '../components/TeamSection';

export function AboutPage() {
  useEffect(() => {
    document.title = 'About Us — DigiWeb Solutions';
    window.scrollTo({ top: 0 });
  }, []);

  const digitalCount = TEAM_MEMBERS.filter((m) => m.teams.includes('digital')).length;
  const developerCount = TEAM_MEMBERS.filter((m) => m.teams.includes('developer')).length;

  return (
    <div className="pt-20">
      {/* Opening Hero */}
      <section className="bg-[#F7F4EE] bg-brand-grid-cream py-20 text-[#14213D] sm:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 font-mono-tech text-xs text-[#FF5A1F]">
              <span className="h-2 w-2 rounded-[2px] bg-[#FF5A1F]" aria-hidden="true" />
              <span>About DigiWeb Solutions</span>
            </div>
            <h1 className="mt-4 font-display text-[clamp(2.4rem,5vw,4.3rem)] font-bold leading-[1.04] tracking-[-0.03em]">
              One in-house team for marketing reach and web engineering.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#3a455e] sm:text-lg">
              Most businesses split their brand across one vendor for social ads and another for
              websites. DigiWeb Solutions combines both—{digitalCount} digital marketing and
              creative specialists working alongside {developerCount} full-stack developers,
              database engineers, and AI specialists.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#FF5A1F] px-7 py-3.5 font-display text-sm font-semibold text-white transition-colors hover:bg-[#e24610]"
              >
                <span>Start a Campaign</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/testimonials"
                className="inline-flex items-center rounded-full border border-[#14213D]/20 bg-white px-7 py-3.5 font-display text-sm font-semibold text-[#14213D] transition-colors hover:bg-[#14213D] hover:text-white"
              >
                Read Client Reviews
              </Link>
            </div>
          </div>

          <div className="flex justify-center lg:col-span-5">
            <div className="w-full max-w-sm rounded-[2.25rem] bg-[#14213D] p-10 text-white shadow-xl shadow-[#14213D]/15">
              <BrandMark tone="dark" className="h-20 w-20" />
              <p className="mt-6 font-display text-2xl font-bold tracking-tight">
                {SITE_CONFIG.companyName}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-white/75">
                Three stacked blocks represent interface, logic, and data. The curve is the
                reach created by our marketing team. The orange block is the signal linking both
                sides.
              </p>
              <div className="mt-7 grid grid-cols-3 gap-3 border-t border-white/12 pt-5 text-center">
                <div>
                  <p className="font-display text-2xl font-bold text-[#FF5A1F]">
                    {TEAM_MEMBERS.length}
                  </p>
                  <p className="text-[11px] text-white/65">People</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold">{digitalCount}</p>
                  <p className="text-[11px] text-white/65">Digital</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold">{developerCount}</p>
                  <p className="text-[11px] text-white/65">Developers</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How we work / values */}
      <section className="bg-white py-20 text-[#14213D] sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono-tech text-xs text-[#FF5A1F]">
              <span className="h-2 w-2 rounded-[2px] bg-[#FF5A1F]" aria-hidden="true" />
              <span>How We Think</span>
            </div>
            <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3.3rem)] font-bold leading-[1.08] tracking-[-0.03em]">
              Built around clarity, speed, and honest tracking.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {COMPANY_VALUES.map((item) => (
              <div
                key={item.title}
                className="rounded-3xl border border-[#14213D]/10 bg-[#F7F4EE]/70 p-8"
              >
                <span className="inline-block h-2.5 w-2.5 rounded-[2px] bg-[#FF5A1F]" />
                <h3 className="mt-4 font-display text-2xl font-bold tracking-tight">
                  {item.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#4a5568]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Roster */}
      <TeamSection />
    </div>
  );
}
