import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Globe, Server, Database, Palette, Sparkles } from 'lucide-react';
import { WEB_TECH_CATEGORIES } from '../data/site';
import { renderToolIcons } from './ToolIcon';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const ICONS: Record<string, typeof Globe> = {
  frontend: Globe,
  backend: Server,
  database: Database,
  'design-ux': Palette,
  ai: Sparkles,
};

/**
 * Bright Warm Cream (#F7F4EE) Web & AI Stack explorer with a single crisp white active panel
 * so authentic tech logos (React, Next.js, Node, Express, MongoDB, MySQL, PostgreSQL, OpenAI)
 * look crystal-clear without feeling heavy or dark.
 */
export function WebTechSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] = useState(WEB_TECH_CATEGORIES[0].id);

  const activeCategory =
    WEB_TECH_CATEGORIES.find((cat) => cat.id === activeId) ?? WEB_TECH_CATEGORIES[0];

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      gsap.from('.web-intro', {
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
      if (!panelRef.current) return;

      gsap.fromTo(
        '.tech-pill-item',
        { y: 10 },
        {
          y: 0,
          duration: 0.25,
          stagger: 0.03,
          ease: 'power2.out',
          clearProps: 'transform',
          overwrite: true,
        }
      );
    },
    { scope: panelRef, dependencies: [activeId] }
  );

  const ActiveIcon = ICONS[activeCategory.id] ?? Globe;

  return (
    <section
      id="tech-stack"
      ref={sectionRef}
      className="bg-[#FFFFFF] py-24 text-[#14213D] sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="web-intro grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 font-mono-tech text-xs text-[#FF5A1F]">
              <span className="h-2 w-2 rounded-[2px] bg-[#FF5A1F]" aria-hidden="true" />
              <span>Full-Stack Foundation — Team Developer</span>
            </div>
            <h2 className="mt-3 font-display text-[clamp(2.1rem,4.4vw,3.75rem)] font-bold leading-[1.06] tracking-[-0.03em]">
              Websites, databases, and AI built to convert every click.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base leading-relaxed text-[#4a5568]">
              Marketing brings the traffic. Our six-member developer team builds the fast
              frontends, APIs, databases, cloud deployments, and AI integrations behind it.
            </p>
          </div>
        </div>

        {/* Clean 5-layer tab selector */}
        <div className="web-intro mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {WEB_TECH_CATEGORIES.map((category) => {
            const Icon = ICONS[category.id] ?? Globe;
            const isActive = category.id === activeId;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setActiveId(category.id)}
                aria-pressed={isActive}
                className={`group flex flex-col items-start rounded-2xl border p-4 text-left transition-all duration-200 ${
                  isActive
                    ? 'border-[#14213D] bg-[#14213D] text-white shadow-lg shadow-[#14213D]/15'
                    : 'border-[#14213D]/10 bg-[#F7F4EE]/70 text-[#14213D] hover:border-[#FF5A1F]/50 hover:bg-white'
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <Icon className="h-5 w-5 text-[#FF5A1F]" aria-hidden="true" />
                  <span
                    className={`h-2 w-2 rounded-[2px] ${
                      isActive ? 'bg-[#FF5A1F]' : 'bg-[#14213D]/15'
                    }`}
                  />
                </div>
                <span className="mt-4 font-display text-base font-semibold leading-snug">
                  {category.title}
                </span>
                <span
                  className={`mt-1 font-mono-tech text-[11px] ${
                    isActive ? 'text-white/70' : 'text-[#4a5568]'
                  }`}
                >
                  {category.items.length} skills
                </span>
              </button>
            );
          })}
        </div>

        {/* Airy Warm Cream active layer panel with crisp white tool cards */}
        <div
          ref={panelRef}
          className="mt-6 rounded-3xl border border-[#14213D]/8 bg-[#F7F4EE] p-7 sm:p-10"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-medium text-[#FF5A1F]">
                <ActiveIcon className="h-4 w-4" aria-hidden="true" />
                <span>{activeCategory.layerLabel}</span>
              </div>
              <h3 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#14213D]">
                {activeCategory.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[#4a5568]">
                {activeCategory.summary}
              </p>

              <div className="mt-7">
                <a
                  href="#contact"
                  className="inline-flex items-center rounded-full bg-[#FF5A1F] px-6 py-3 font-display text-sm font-semibold text-white transition-colors hover:bg-[#e24610]"
                >
                  Discuss a Web Project
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {activeCategory.items.map((item) => (
                  <div
                    key={item}
                    className="tech-pill-item flex items-center justify-between gap-3 rounded-xl bg-white px-4 py-3.5 shadow-sm ring-1 ring-[#14213D]/[0.07] transition-all hover:ring-[#FF5A1F]/45"
                  >
                    <span className="text-sm font-semibold text-[#14213D]">{item}</span>
                    {renderToolIcons(item, 'light', 18)}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Clean airy full stack index on pure white */}
        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-7 border-t border-[#14213D]/10 pt-10 sm:grid-cols-2 lg:grid-cols-5">
          {WEB_TECH_CATEGORIES.map((cat) => (
            <div key={cat.id}>
              <h4 className="font-display text-sm font-bold text-[#14213D]">{cat.title}</h4>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {cat.items.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#F7F4EE] px-2.5 py-1 text-[11px] font-medium text-[#14213D] ring-1 ring-[#14213D]/[0.07]"
                  >
                    <span>{item}</span>
                    {renderToolIcons(item, 'light', 12)}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
