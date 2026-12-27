import { useState, useEffect } from 'react';
import { ArrowRight, X, TrendingUp, Clapperboard, Globe } from 'lucide-react';
import { WORK_SAMPLES, type WorkSample } from '../data/site';
import { renderToolIcons } from './ToolIcon';

type WorkFilter = 'All' | WorkSample['category'];
const FILTERS: WorkFilter[] = ['All', 'Digital & Growth', 'Video & Reels', 'Web & AI'];

/**
 * Clean, airy visual preview graphics for each sample slot — no repeated title text,
 * just crisp, light editorial composition matched to DigiWeb Solutions' brand palette.
 */
function WorkPreviewGraphic({ category }: { category: WorkSample['category'] }) {
  if (category === 'Digital & Growth') {
    return (
      <div
        aria-hidden="true"
        className="relative flex h-48 items-end justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-[#FFF1EB] via-[#FFE4D6] to-[#FFD5BF] p-6"
      >
        <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 text-xs font-medium text-[#14213D] shadow-sm">
          <TrendingUp className="h-3.5 w-3.5 text-[#FF5A1F]" />
          <span>Campaign Preview</span>
        </div>
        {/* Clean minimalist rising bar motif */}
        <div className="flex w-full items-end gap-2.5 pt-10">
          {[32, 48, 42, 66, 58, 82, 96].map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-t-lg transition-all duration-500 group-hover:-translate-y-1"
              style={{
                height: `${h}px`,
                backgroundColor: i >= 5 ? '#FF5A1F' : i >= 3 ? '#14213D' : 'rgba(20, 33, 61, 0.22)',
              }}
            />
          ))}
        </div>
      </div>
    );
  }

  if (category === 'Video & Reels') {
    return (
      <div
        aria-hidden="true"
        className="relative flex h-48 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#F4EFE6] via-[#ECE5D8] to-[#E4DAC8] p-6"
      >
        <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 text-xs font-medium text-[#14213D] shadow-sm">
          <Clapperboard className="h-3.5 w-3.5 text-[#FF5A1F]" />
          <span>Reels & Video</span>
        </div>
        {/* Minimalist vertical Reel frames motif */}
        <div className="mt-7 flex items-center gap-3">
          <div className="h-24 w-16 -rotate-6 rounded-xl border border-[#14213D]/12 bg-white/75 p-2 shadow-sm transition-transform duration-500 group-hover:-rotate-12">
            <div className="h-2 w-8 rounded-full bg-[#14213D]/20" />
            <div className="mt-2 h-14 rounded-lg bg-[#14213D]/10" />
          </div>
          <div className="z-10 flex h-28 w-20 items-center justify-center rounded-xl bg-[#14213D] shadow-lg shadow-[#14213D]/20 transition-transform duration-500 group-hover:scale-105">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FF5A1F]">
              <svg viewBox="0 0 24 24" className="ml-0.5 h-4 w-4 fill-white">
                <polygon points="6,4 20,12 6,20" />
              </svg>
            </span>
          </div>
          <div className="h-24 w-16 rotate-6 rounded-xl border border-[#14213D]/12 bg-white/75 p-2 shadow-sm transition-transform duration-500 group-hover:rotate-12">
            <div className="h-2 w-8 rounded-full bg-[#FF5A1F]/40" />
            <div className="mt-2 h-14 rounded-lg bg-[#FF5A1F]/15" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="relative flex h-48 items-end justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#EDF2FA] via-[#E2E9F5] to-[#D4DFEF] px-6 pt-12"
    >
      <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 text-xs font-medium text-[#14213D] shadow-sm">
        <Globe className="h-3.5 w-3.5 text-[#FF5A1F]" />
        <span>Web & AI App</span>
      </div>
      {/* Clean minimalist browser wireframe motif */}
      <div className="w-full max-w-[260px] rounded-t-2xl border border-b-0 border-[#14213D]/12 bg-white p-3.5 shadow-md transition-transform duration-500 group-hover:-translate-y-1.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#FF5A1F]" />
          <span className="h-2 w-2 rounded-full bg-[#14213D]/25" />
          <span className="h-2 w-2 rounded-full bg-[#14213D]/15" />
          <span className="ml-2 h-2 flex-1 rounded-full bg-[#F7F4EE]" />
        </div>
        <div className="mt-3.5 grid grid-cols-3 gap-2">
          <div className="col-span-2 h-12 rounded-lg bg-[#14213D]" />
          <div className="h-12 rounded-lg bg-[#FF5A1F]/20" />
        </div>
        <div className="mt-2 h-2 w-3/4 rounded-full bg-[#14213D]/12" />
        <div className="mt-1.5 h-2 w-1/2 rounded-full bg-[#14213D]/10" />
      </div>
    </div>
  );
}

export function WorkSection() {
  const [filter, setFilter] = useState<WorkFilter>('All');
  const [activeWork, setActiveWork] = useState<WorkSample | null>(null);

  const items =
    filter === 'All' ? WORK_SAMPLES : WORK_SAMPLES.filter((item) => item.category === filter);

  useEffect(() => {
    if (!activeWork) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveWork(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeWork]);

  return (
    <section id="work" className="bg-[#FFFFFF] py-24 text-[#14213D] sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 font-mono-tech text-xs text-[#FF5A1F]">
              <span className="h-2 w-2 rounded-[2px] bg-[#FF5A1F]" aria-hidden="true" />
              <span>Portfolio Showcase</span>
            </div>
            <h2 className="mt-3 font-display text-[clamp(2.2rem,4.4vw,3.7rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#14213D]">
              Selected work.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#4a5568]">
              Placeholder slots ready for your live campaigns, Reels, and websites.
            </p>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter work samples"
          >
            {FILTERS.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={filter === cat}
                onClick={() => setFilter(cat)}
                className={`rounded-full px-4 py-2 font-display text-sm font-medium transition-all ${
                  filter === cat
                    ? 'bg-[#14213D] text-white shadow-sm'
                    : 'bg-[#F7F4EE] text-[#14213D]/80 hover:bg-[#ece6da] hover:text-[#14213D]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col justify-between rounded-3xl border border-[#14213D]/8 bg-[#F7F4EE]/55 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#14213D]/18 hover:bg-white hover:shadow-xl hover:shadow-[#14213D]/[0.06]"
            >
              <div>
                <WorkPreviewGraphic category={item.category} />

                <div className="px-2 pt-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="whitespace-nowrap font-display font-semibold text-[#FF5A1F]">
                      {item.category}
                    </span>
                    <span className="whitespace-nowrap font-mono-tech text-[#14213D]/45">
                      {item.clientLabel}
                    </span>
                  </div>

                  <h3 className="mt-2.5 font-display text-xl font-bold leading-snug tracking-[-0.015em] text-[#14213D]">
                    {item.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#4a5568]">
                    {item.scope}
                  </p>

                  {/* Airy light-surface tool chips with crisp true-color brand icons */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {item.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-medium text-[#14213D] ring-1 ring-[#14213D]/10"
                      >
                        <span>{tech}</span>
                        {renderToolIcons(tech, 'light', 13)}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 border-t border-[#14213D]/8 px-2 pt-4 pb-1">
                <button
                  type="button"
                  onClick={() => setActiveWork(item)}
                  className="inline-flex w-full items-center justify-between font-display text-sm font-semibold text-[#14213D] transition-colors hover:text-[#FF5A1F]"
                >
                  <span>Inspect Slot Details</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Light, clean Detail Modal */}
      {activeWork && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#14213D]/45 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="work-modal-title"
          onClick={() => setActiveWork(null)}
        >
          <div
            className="w-full max-w-xl rounded-3xl bg-white p-7 text-[#14213D] shadow-2xl sm:p-9"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono-tech text-xs font-medium text-[#FF5A1F]">
                  {activeWork.category}
                </p>
                <h3
                  id="work-modal-title"
                  className="mt-1 font-display text-2xl font-bold tracking-tight"
                >
                  {activeWork.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveWork(null)}
                aria-label="Close project details"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#14213D]/15 text-[#14213D] hover:bg-[#F7F4EE]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#4a5568]">{activeWork.scope}</p>

            <div className="mt-6">
              <h4 className="font-display text-sm font-bold">Suggested deliverables</h4>
              <ul className="mt-2.5 space-y-2 text-sm text-[#2d3748]">
                {activeWork.deliverables.map((d) => (
                  <li key={d} className="border-b border-[#14213D]/8 pb-2">
                    {d}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <h4 className="font-display text-sm font-bold">Tools & stack</h4>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {activeWork.stack.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#F7F4EE] px-3 py-1.5 text-xs font-medium text-[#14213D] ring-1 ring-[#14213D]/10"
                  >
                    <span>{tech}</span>
                    {renderToolIcons(tech, 'light', 14)}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setActiveWork(null)}
                className="rounded-full border border-[#14213D]/15 px-5 py-2.5 font-display text-sm font-semibold text-[#14213D] hover:bg-[#F7F4EE]"
              >
                Close
              </button>
              <a
                href="#contact"
                onClick={() => setActiveWork(null)}
                className="rounded-full bg-[#FF5A1F] px-5 py-2.5 font-display text-sm font-semibold text-white hover:bg-[#e24610]"
              >
                Request Similar Scope
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
