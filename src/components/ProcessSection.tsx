import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { PROCESS_STAGES } from '../data/site';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      gsap.fromTo(
        '.process-beam',
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.process-grid',
            start: 'top 82%',
            end: 'bottom 60%',
            scrub: 0.5,
          },
        }
      );

      gsap.from('.process-card', {
        y: 16,
        duration: 0.4,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.process-grid',
          start: 'top 95%',
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="process"
      ref={sectionRef}
      className="bg-[#F7F4EE] bg-brand-grid-cream py-24 text-[#14213D] sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 font-mono-tech text-xs text-[#FF5A1F]">
              <span className="h-2 w-2 rounded-[2px] bg-[#FF5A1F]" aria-hidden="true" />
              <span>How Both Teams Move</span>
            </div>
            <h2 className="mt-3 font-display text-[clamp(2.1rem,4.4vw,3.7rem)] font-bold leading-[1.06] tracking-[-0.03em]">
              Digital strategy leads, engineering powers it.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base leading-relaxed text-[#4a5568]">
              Marketing and development run side by side across four stages so campaigns,
              content, tracking, and your website launch together.
            </p>
          </div>
        </div>

        {/* Scroll-driven orange progress rail */}
        <div className="mt-14 hidden h-[3px] w-full overflow-hidden rounded-full bg-[#14213D]/12 lg:block">
          <div
            className="process-beam h-full w-full origin-left rounded-full bg-[#FF5A1F]"
            aria-hidden="true"
          />
        </div>

        <div className="process-grid mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STAGES.map((stage) => (
            <div
              key={stage.step}
              className="process-card flex flex-col justify-between rounded-3xl border border-[#14213D]/10 bg-white p-6 shadow-sm"
            >
              <div>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#14213D] font-mono-tech text-xs font-medium text-white">
                  {stage.step}
                </span>
                <h3 className="mt-4 font-display text-xl font-bold tracking-tight">
                  {stage.title}
                </h3>

                <div className="mt-5 space-y-4 border-t border-[#14213D]/10 pt-4 text-sm">
                  <div>
                    <p className="font-display text-xs font-semibold text-[#FF5A1F]">
                      Digital track
                    </p>
                    <p className="mt-1 leading-relaxed text-[#2d3748]">{stage.digitalTrack}</p>
                  </div>
                  <div>
                    <p className="font-display text-xs font-semibold text-[#14213D]">
                      Development track
                    </p>
                    <p className="mt-1 leading-relaxed text-[#4a5568]">{stage.devTrack}</p>
                  </div>
                </div>
              </div>

              <p className="mt-6 border-t border-[#14213D]/10 pt-4 text-xs font-medium text-[#14213D]">
                Result: {stage.outcome}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
