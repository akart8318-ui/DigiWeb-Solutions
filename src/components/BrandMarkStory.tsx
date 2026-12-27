import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { BRAND_MARK_PARTS } from '../data/site';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Bold Signal Orange (#FF5A1F) band inspired directly by the logo.jpeg brand sheet.
 * Interactive animated SVG emblem where selecting each meaning highlights and shifts
 * that exact part of the DigiWeb mark in real time.
 */
export function BrandMarkStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeId, setActiveId] = useState<string>('reach');

  const activePart = BRAND_MARK_PARTS.find((p) => p.id === activeId) ?? BRAND_MARK_PARTS[0];

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      gsap.from('.story-reveal', {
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

  // Determine transform/highlight for each SVG geometry piece
  const isAll = (id: string) => activeId === id;

  return (
    <section
      id="brand-story"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#FF5A1F] bg-brand-dots-orange py-20 text-white sm:py-24"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
        {/* Left interactive emblem inside a rounded navy/cream badge matching logo.jpeg */}
        <div className="story-reveal flex flex-col items-center lg:col-span-5">
          <div className="flex h-64 w-64 items-center justify-center rounded-[2.75rem] bg-[#14213D] shadow-2xl shadow-[#14213D]/30 sm:h-76 sm:w-76">
            <svg
              viewBox="0 0 88 88"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="h-36 w-36 overflow-visible sm:h-44 sm:w-44"
              aria-label="Interactive DigiWeb Solutions logo mark"
            >
              {/* Top Block: Interface */}
              <rect
                x="4"
                y="6"
                width="21"
                height="21"
                fill="#FFFFFF"
                onClick={() => setActiveId('interface')}
                className="cursor-pointer transition-all duration-300"
                style={{
                  opacity: isAll('interface') ? 1 : 0.48,
                  transform: isAll('interface') ? 'translate(-4px, -3px)' : 'translate(0, 0)',
                }}
              />
              {/* Middle Block: Orange Signal */}
              <rect
                x="4"
                y="33.5"
                width="21"
                height="21"
                fill="#FF5A1F"
                onClick={() => setActiveId('signal')}
                className="cursor-pointer transition-all duration-300"
                style={{
                  opacity: isAll('signal') ? 1 : 0.72,
                  transform: isAll('signal') ? 'translate(-5px, 0px) scale(1.08)' : 'translate(0, 0)',
                  transformOrigin: '14.5px 44px',
                }}
              />
              {/* Bottom Block: Data */}
              <rect
                x="4"
                y="61"
                width="21"
                height="21"
                fill="#FFFFFF"
                onClick={() => setActiveId('data')}
                className="cursor-pointer transition-all duration-300"
                style={{
                  opacity: isAll('data') ? 1 : 0.48,
                  transform: isAll('data') ? 'translate(-4px, 3px)' : 'translate(0, 0)',
                }}
              />
              {/* Sweeping D Curve: Marketing Reach */}
              <path
                d="M35 6H45C68.2 6 84 21.8 84 44C84 66.2 68.2 82 45 82H35V61.5H44.5C55.8 61.5 63.5 54.4 63.5 44C63.5 33.6 55.8 26.5 44.5 26.5H35V6Z"
                fill="#FFFFFF"
                onClick={() => setActiveId('reach')}
                className="cursor-pointer transition-all duration-300"
                style={{
                  opacity: isAll('reach') ? 1 : 0.5,
                  transform: isAll('reach') ? 'translate(5px, 0px)' : 'translate(0, 0)',
                }}
              />
            </svg>
          </div>
          <p className="mt-4 font-display text-xs font-medium text-white/90">
            Click any piece of the mark to inspect what it represents
          </p>
        </div>

        {/* Right interactive selector & explanation */}
        <div className="story-reveal lg:col-span-7">
          <h2 className="font-display text-[clamp(2rem,4vw,3.2rem)] font-bold leading-[1.08] tracking-[-0.03em]">
            What the mark means.
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/92 sm:text-lg">
            Three blocks are the stack our developers build—interface, logic and data. The curve
            is the reach our marketing team creates. Together they form a D. The orange block is
            the signal that links both teams.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {BRAND_MARK_PARTS.map((part) => {
              const active = part.id === activeId;
              return (
                <button
                  key={part.id}
                  type="button"
                  onClick={() => setActiveId(part.id)}
                  aria-pressed={active}
                  className={`rounded-2xl border p-4 text-left transition-all duration-200 ${
                    active
                      ? 'border-[#14213D] bg-[#14213D] text-white shadow-xl shadow-[#14213D]/25'
                      : 'border-white/30 bg-white/12 text-white hover:bg-white/22'
                  }`}
                >
                  <span
                    className={`font-mono-tech text-[11px] ${
                      active ? 'text-[#FF5A1F]' : 'text-white/80'
                    }`}
                  >
                    {part.team}
                  </span>
                  <span className="mt-1 block font-display text-base font-semibold">
                    {part.title}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-5 rounded-2xl bg-[#F7F4EE] p-5 text-[#14213D]">
            <p className="font-display text-sm font-bold text-[#FF5A1F]">{activePart.title}</p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#2d3748]">
              {activePart.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
