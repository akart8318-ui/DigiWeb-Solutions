import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Film, Sparkles, Smartphone, Palette } from 'lucide-react';
import { CREATIVE_TOOLS_ROW_1, CREATIVE_TOOLS_ROW_2 } from '../data/site';
import { renderToolIcons } from './ToolIcon';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CREATIVE_PILLARS = [
  {
    icon: Film,
    title: 'Video Shooting & Editing',
    desc: 'On-location shoots, clean pacing, color grading, and ad-ready cuts.',
    tools: ['Premiere Pro', 'DaVinci Resolve', 'Final Cut Pro'],
    output: 'Brand films, promo edits & ad cuts',
  },
  {
    icon: Sparkles,
    title: 'AI Video Production',
    desc: 'Fast, high-impact AI-assisted video concepts tailored for social feeds and ads.',
    tools: ['After Effects', 'CapCut', 'OpenAI API'],
    output: 'AI motion concepts & product reels',
  },
  {
    icon: Smartphone,
    title: 'Reels Management',
    desc: 'Consistent vertical video calendars, formatting, and multi-platform rollouts.',
    tools: ['CapCut', 'Instagram', 'Meta'],
    output: 'Publishing cadence & hook optimization',
  },
  {
    icon: Palette,
    title: 'Graphic & Brand Design',
    desc: 'Social media creatives, vector assets, ad banners, and clean brand identity packs.',
    tools: ['Adobe Illustrator', 'Adobe Photoshop', 'Canva', 'Figma'],
    output: 'Ad creatives, carousels & UI kits',
  },
];

/**
 * Dedicated Creative Production Suite band on Warm Cream (#F7F4EE)
 * featuring opposite-direction dual kinetic marquees for all 9 creative tools
 * and 4 always-visible, richly detailed production pillar cards.
 */
export function CreativeSuiteSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      // Animate subtle vertical lift only — cards NEVER sit invisible or half-faded!
      gsap.from('.creative-card', {
        y: 18,
        duration: 0.45,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.creative-grid',
          start: 'top 95%',
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  const row1 = [...CREATIVE_TOOLS_ROW_1, ...CREATIVE_TOOLS_ROW_1, ...CREATIVE_TOOLS_ROW_1];
  const row2 = [
    ...CREATIVE_TOOLS_ROW_2,
    ...CREATIVE_TOOLS_ROW_2,
    ...CREATIVE_TOOLS_ROW_2,
    ...CREATIVE_TOOLS_ROW_2,
  ];

  return (
    <section
      id="creative-suite"
      ref={sectionRef}
      aria-labelledby="creative-suite-heading"
      className="overflow-hidden bg-[#F7F4EE] py-24 text-[#14213D] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 font-mono-tech text-xs text-[#FF5A1F]">
              <span className="h-2 w-2 rounded-[2px] bg-[#FF5A1F]" aria-hidden="true" />
              <span>Creative Production Studio</span>
            </div>
            <h2
              id="creative-suite-heading"
              className="mt-3 font-display text-[clamp(2rem,4.2vw,3.4rem)] font-bold leading-[1.06] tracking-[-0.03em]"
            >
              Shot, edited, designed, and animated in-house.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base leading-relaxed text-[#4a5568]">
              Nine industry-standard video, motion, design, and UI tools powering our ads,
              Reels, AI video campaigns, and landing page visuals.
            </p>
          </div>
        </div>
      </div>

      {/* Dual opposite-direction kinetic marquees with authentic trailing tool logos */}
      <div className="marquee-wrapper mt-12 space-y-4 border-y border-[#14213D]/10 bg-white py-6">
        <div className="animate-marquee-left items-center gap-4 px-4">
          {row1.map((tool, i) => (
            <div
              key={`${tool.name}-${i}`}
              className="flex shrink-0 items-center gap-3 rounded-full bg-[#14213D] px-6 py-3 text-white shadow-sm"
            >
              <span className="font-display text-sm font-semibold">{tool.name}</span>
              {renderToolIcons(tool.name, 'dark', 16)}
              <span className="border-l border-white/15 pl-3 text-xs text-white/65">
                {tool.focus}
              </span>
            </div>
          ))}
        </div>

        <div className="animate-marquee-right items-center gap-4 px-4">
          {row2.map((tool, i) => (
            <div
              key={`${tool.name}-${i}`}
              className="flex shrink-0 items-center gap-3 rounded-full border border-[#14213D]/15 bg-[#F7F4EE] px-6 py-3 text-[#14213D] shadow-sm"
            >
              <span className="font-display text-sm font-semibold">{tool.name}</span>
              {renderToolIcons(tool.name, 'light', 16)}
              <span className="border-l border-[#14213D]/15 pl-3 text-xs text-[#4a5568]">
                {tool.focus}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* 4 Creative Pillars — rich, balanced, always 100% readable */}
      <div className="mx-auto mt-14 max-w-7xl px-5 sm:px-8">
        <div className="creative-grid grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CREATIVE_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <article
                key={pillar.title}
                className="creative-card flex flex-col justify-between rounded-3xl border border-[#14213D]/10 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#FF5A1F]/55 hover:shadow-lg hover:shadow-[#14213D]/[0.05]"
              >
                <div>
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#14213D] text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-bold tracking-tight text-[#14213D]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4a5568]">{pillar.desc}</p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {pillar.tools.map((tool) => (
                      <span
                        key={tool}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#F7F4EE] px-2.5 py-1 text-[11px] font-medium text-[#14213D] ring-1 ring-[#14213D]/[0.07]"
                      >
                        <span>{tool}</span>
                        {renderToolIcons(tool, 'light', 12)}
                      </span>
                    ))}
                  </div>
                </div>

                <p className="mt-6 border-t border-[#14213D]/8 pt-4 font-mono-tech text-[11px] text-[#FF5A1F]">
                  {pillar.output}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
