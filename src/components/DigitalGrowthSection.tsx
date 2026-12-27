import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Search, Share2, Target, Clapperboard, Workflow, MapPin } from 'lucide-react';
import { DIGITAL_GROWTH_CATEGORIES } from '../data/site';
import { renderToolIcons } from './ToolIcon';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const ICONS: Record<string, typeof Search> = {
  seo: Search,
  social: Share2,
  paid: Target,
  content: Clapperboard,
  automation: Workflow,
  local: MapPin,
};

/**
 * MAIN FOCUS SECTION — Airy, bright White (#FFFFFF) showcase for Digital Marketing & Growth
 * so every authentic brand logo (Meta, Google Ads, GA4, Instagram, Facebook, Canva, Ps, Zapier, Make) pops vibrantly.
 */
export function DigitalGrowthSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [selectedId, setSelectedId] = useState<string>('all');

  const visibleCategories =
    selectedId === 'all'
      ? DIGITAL_GROWTH_CATEGORIES
      : DIGITAL_GROWTH_CATEGORIES.filter((c) => c.id === selectedId);

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      gsap.from('.dm-intro', {
        y: 16,
        duration: 0.45,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 95%',
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      if (!gridRef.current) return;

      gsap.fromTo(
        '.dm-card',
        { y: 12 },
        {
          y: 0,
          duration: 0.32,
          stagger: 0.04,
          ease: 'power2.out',
          clearProps: 'transform',
          overwrite: true,
        }
      );
    },
    { scope: gridRef, dependencies: [selectedId] }
  );

  return (
    <section
      id="digital-growth"
      ref={sectionRef}
      className="bg-[#FFFFFF] py-24 text-[#14213D] sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="dm-intro grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 font-mono-tech text-xs text-[#FF5A1F]">
              <span className="h-2 w-2 rounded-[2px] bg-[#FF5A1F]" aria-hidden="true" />
              <span>Primary Focus — Team Digital</span>
            </div>
            <h2 className="mt-3 font-display text-[clamp(2.2rem,4.6vw,3.9rem)] font-bold leading-[1.05] tracking-[-0.03em]">
              Digital marketing built for measurable reach.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base leading-relaxed text-[#4a5568] sm:text-lg">
              Every campaign—from technical SEO and Google Analytics 4 to Meta Ads, Google Ads,
              Reels, and CRM automation—is planned, produced, and tuned in-house.
            </p>
          </div>
        </div>

        {/* Clean pill filters */}
        <div
          className="dm-intro mt-12 flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Filter digital marketing capabilities"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedId === 'all'}
            onClick={() => setSelectedId('all')}
            className={`rounded-full px-5 py-2.5 font-display text-sm font-semibold transition-all ${
              selectedId === 'all'
                ? 'bg-[#FF5A1F] text-white shadow-sm'
                : 'bg-[#F7F4EE] text-[#14213D]/85 hover:bg-[#ece6da]'
            }`}
          >
            All Channels (6)
          </button>
          {DIGITAL_GROWTH_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={selectedId === cat.id}
              onClick={() => setSelectedId(cat.id)}
              className={`rounded-full px-4 py-2.5 font-display text-sm font-medium transition-all ${
                selectedId === cat.id
                  ? 'bg-[#14213D] text-white shadow-sm'
                  : 'bg-[#F7F4EE] text-[#14213D]/85 hover:bg-[#ece6da]'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* Bright, airy 6-category command board */}
        <div ref={gridRef} className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((cat) => {
            const Icon = ICONS[cat.id] ?? Search;
            return (
              <article
                key={cat.id}
                className="dm-card flex flex-col justify-between rounded-3xl border border-[#14213D]/8 bg-[#F7F4EE]/60 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#FF5A1F]/40 hover:bg-white hover:shadow-xl hover:shadow-[#14213D]/[0.05]"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#14213D] text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono-tech text-[11px] font-medium text-[#FF5A1F]">
                      {cat.accentNote}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-2xl font-bold tracking-tight text-[#14213D]">
                    {cat.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4a5568]">{cat.summary}</p>

                  <ul className="mt-6 space-y-2 border-t border-[#14213D]/8 pt-5">
                    {cat.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center justify-between gap-3 rounded-xl bg-white px-3.5 py-2.5 text-sm font-medium text-[#14213D] ring-1 ring-[#14213D]/[0.06]"
                      >
                        <span>{item}</span>
                        {renderToolIcons(item, 'light', 16)}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>

        {/* Clean dark accent CTA strip for intentional contrast */}
        <div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-3xl bg-[#14213D] p-8 text-white sm:flex-row sm:items-center sm:px-10">
          <div>
            <p className="font-display text-2xl font-bold">
              Ready to launch Meta Ads, Google Ads, SEO, or Reels?
            </p>
            <p className="mt-1.5 text-sm text-white/75">
              We connect campaigns straight to your landing pages, GA4 tracking, and CRM.
            </p>
          </div>
          <a
            href="#contact"
            className="shrink-0 rounded-full bg-[#FF5A1F] px-7 py-3.5 font-display text-sm font-semibold text-white transition-colors hover:bg-[#e24610]"
          >
            Start a Campaign
          </a>
        </div>
      </div>
    </section>
  );
}
