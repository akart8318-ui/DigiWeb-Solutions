import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ArrowDown } from 'lucide-react';
import { HeroScene3D } from './HeroScene3D';

gsap.registerPlugin(useGSAP);

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const primaryBtnRef = useRef<HTMLAnchorElement>(null);

  useGSAP(
    (_ctx, contextSafe) => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      // Choreographed curtain/clip-path + 3D stage reveal timeline
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
      tl.from('.hero-line-inner', {
        yPercent: 115,
        duration: 0.9,
        stagger: 0.1,
      })
        .from(
          '.hero-copy',
          {
            autoAlpha: 0,
            y: 20,
            duration: 0.7,
            stagger: 0.08,
          },
          '-=0.45'
        )
        .from(
          '.hero-stage',
          {
            autoAlpha: 0,
            scale: 0.88,
            duration: 1.0,
          },
          0.15
        );

      // Magnetic button interaction using gsap.quickTo (per gsap-performance skill)
      const btn = primaryBtnRef.current;
      if (!btn || !contextSafe) return;

      const xTo = gsap.quickTo(btn, 'x', { duration: 0.35, ease: 'power3.out' });
      const yTo = gsap.quickTo(btn, 'y', { duration: 0.35, ease: 'power3.out' });

      const onMove = contextSafe((e: PointerEvent) => {
        if (e.pointerType !== 'mouse') return;
        const rect = btn.getBoundingClientRect();
        const relX = e.clientX - (rect.left + rect.width / 2);
        const relY = e.clientY - (rect.top + rect.height / 2);
        xTo(relX * 0.22);
        yTo(relY * 0.28);
      });

      const onLeave = contextSafe(() => {
        xTo(0);
        yTo(0);
      });

      btn.addEventListener('pointermove', onMove);
      btn.addEventListener('pointerleave', onLeave);

      return () => {
        btn.removeEventListener('pointermove', onMove);
        btn.removeEventListener('pointerleave', onLeave);
      };
    },
    { scope: heroRef }
  );

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative flex min-h-screen items-center overflow-hidden bg-[#F7F4EE] bg-brand-grid-cream pt-24 pb-16 text-[#14213D]"
    >
      {/* Subtle orange signal halo behind the 3D logo mark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-6%] top-[14%] h-[460px] w-[460px] rounded-full bg-[#FF5A1F]/14 blur-[120px]"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-7">
          <div className="hero-copy mb-5 inline-flex items-center gap-2.5 rounded-full border border-[#14213D]/14 bg-white/80 px-4 py-1.5 backdrop-blur-sm">
            <span className="h-2.5 w-2.5 rounded-[2px] bg-[#FF5A1F]" aria-hidden="true" />
            <span className="font-display text-xs font-semibold text-[#14213D]">
              Digital Marketing First • Full-Stack Engineering Built In
            </span>
          </div>

          <h1 className="font-display text-[clamp(2.55rem,5.8vw,4.9rem)] font-bold leading-[1.03] tracking-[-0.035em] text-[#14213D]">
            <span className="block overflow-hidden pb-1">
              <span className="hero-line-inner block">Digital marketing that</span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span className="hero-line-inner block">
                builds <span className="text-[#FF5A1F]">reach</span>, backed by
              </span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span className="hero-line-inner block">full-stack web code.</span>
            </span>
          </h1>

          <p className="hero-copy mt-6 max-w-xl text-base leading-relaxed text-[#3a455e] sm:text-lg">
            DigiWeb Solutions grows brands with Meta Ads, Google Ads, SEO, Reels, video
            production, and creative design—connected directly to custom websites, databases,
            and AI automation built by our own in-house developers.
          </p>

          <div className="hero-copy mt-9 flex flex-wrap items-center gap-4">
            <a
              ref={primaryBtnRef}
              href="#contact"
              className="inline-flex items-center justify-center rounded-full bg-[#FF5A1F] px-7 py-3.5 font-display text-sm font-semibold text-white shadow-lg shadow-[#FF5A1F]/25 transition-colors hover:bg-[#e24610]"
            >
              Plan a Campaign
            </a>
            <a
              href="#digital-growth"
              className="inline-flex items-center justify-center rounded-full border-2 border-[#14213D]/20 bg-white/70 px-7 py-3.5 font-display text-sm font-semibold text-[#14213D] transition-colors hover:border-[#14213D] hover:bg-[#14213D] hover:text-white"
            >
              Explore Marketing & Web
            </a>
          </div>

          <div className="hero-copy mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-[#14213D]/12 pt-6 text-sm">
            <div>
              <span className="font-display font-bold text-[#14213D]">Team Digital</span>
              <span className="ml-2 text-[#4a5568]">Ads · SEO · Reels · Video</span>
            </div>
            <div>
              <span className="font-display font-bold text-[#14213D]">Team Developer</span>
              <span className="ml-2 text-[#4a5568]">Full-Stack · Databases · AI</span>
            </div>
          </div>
        </div>

        {/* 3D Extruded DigiWeb D Logo Sculpture */}
        <div className="hero-stage relative h-[340px] w-full sm:h-[430px] lg:col-span-5 lg:h-[520px]">
          <HeroScene3D />
          <p className="pointer-events-none absolute inset-x-0 bottom-1 text-center font-mono-tech text-[11px] text-[#14213D]/55">
            Interactive 3D emblem — move pointer or scroll
          </p>
        </div>
      </div>

      <a
        href="#brand-story"
        aria-label="Scroll to brand story"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 font-display text-xs font-medium text-[#14213D]/60 transition-colors hover:text-[#FF5A1F] sm:inline-flex"
      >
        <span>Scroll</span>
        <ArrowDown className="h-3.5 w-3.5" />
      </a>
    </section>
  );
}
