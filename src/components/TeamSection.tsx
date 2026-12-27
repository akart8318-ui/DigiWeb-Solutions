import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { TEAM_MEMBERS, type TeamId } from '../data/site';
import { TiltCard } from './TiltCard';
import { renderToolIcons } from './ToolIcon';

gsap.registerPlugin(useGSAP);

type TeamFilter = 'all' | TeamId;

export function TeamSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState<TeamFilter>('all');

  const visibleMembers =
    filter === 'all'
      ? TEAM_MEMBERS
      : TEAM_MEMBERS.filter((member) => member.teams.includes(filter));

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      if (!gridRef.current) return;

      gsap.fromTo(
        '.team-card',
        { y: 14 },
        {
          y: 0,
          duration: 0.32,
          stagger: 0.035,
          ease: 'power2.out',
          clearProps: 'transform',
          overwrite: true,
        }
      );
    },
    { scope: gridRef, dependencies: [filter] }
  );

  const digitalCount = TEAM_MEMBERS.filter((m) => m.teams.includes('digital')).length;
  const developerCount = TEAM_MEMBERS.filter((m) => m.teams.includes('developer')).length;

  return (
    <section
      id="team"
      ref={sectionRef}
      className="bg-[#F7F4EE] bg-brand-grid-cream py-24 text-[#14213D] sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono-tech text-xs text-[#FF5A1F]">
              <span className="h-2 w-2 rounded-[2px] bg-[#FF5A1F]" aria-hidden="true" />
              <span>Our People</span>
            </div>
            <h2 className="mt-3 font-display text-[clamp(2.1rem,4.4vw,3.7rem)] font-bold leading-[1.06] tracking-[-0.03em]">
              Meet the DigiWeb Solutions team.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4a5568]">
              Nine specialists across Digital Marketing and Full-Stack Development. Aayush is the
              signal connecting both teams and appears in both filters. Portrait slots are ready
              for your photos.
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter team members">
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'all'}
              onClick={() => setFilter('all')}
              className={`rounded-full px-4 py-2 font-display text-sm font-semibold transition-colors ${
                filter === 'all'
                  ? 'bg-[#FF5A1F] text-white'
                  : 'border border-[#14213D]/15 bg-white text-[#14213D] hover:border-[#14213D]/40'
              }`}
            >
              All ({TEAM_MEMBERS.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'digital'}
              onClick={() => setFilter('digital')}
              className={`rounded-full px-4 py-2 font-display text-sm font-semibold transition-colors ${
                filter === 'digital'
                  ? 'bg-[#14213D] text-white'
                  : 'border border-[#14213D]/15 bg-white text-[#14213D] hover:border-[#14213D]/40'
              }`}
            >
              Team Digital ({digitalCount})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'developer'}
              onClick={() => setFilter('developer')}
              className={`rounded-full px-4 py-2 font-display text-sm font-semibold transition-colors ${
                filter === 'developer'
                  ? 'bg-[#14213D] text-white'
                  : 'border border-[#14213D]/15 bg-white text-[#14213D] hover:border-[#14213D]/40'
              }`}
            >
              Team Developer ({developerCount})
            </button>
          </div>
        </div>

        <div
          ref={gridRef}
          className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 perspective-stage"
        >
          {visibleMembers.map((member) => {
            const isDual = member.teams.length === 2;
            const roleText =
              filter === 'digital'
                ? member.digitalRole
                : filter === 'developer'
                  ? member.developerRole
                  : [member.digitalRole, member.developerRole].filter(Boolean).join(' • ');

            return (
              <TiltCard
                key={member.id}
                maxTilt={5}
                className={`team-card flex flex-col justify-between rounded-3xl border p-6 shadow-sm ${
                  isDual
                    ? 'border-[#FF5A1F] bg-[#14213D] text-white'
                    : 'border-[#14213D]/10 bg-white text-[#14213D] hover:border-[#FF5A1F]/55'
                }`}
              >
                <div>
                  <div className="flex items-center gap-4">
                    <div
                      className={`flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl font-display text-lg font-bold ${
                        isDual
                          ? 'bg-[#FF5A1F] text-white'
                          : member.teams[0] === 'digital'
                            ? 'bg-[#FF5A1F]/12 text-[#FF5A1F]'
                            : 'bg-[#14213D] text-white'
                      }`}
                    >
                      {member.photoUrl ? (
                        <img
                          src={member.photoUrl}
                          alt={member.name}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <span aria-label={`${member.name} photo placeholder`}>
                          {member.initials}
                        </span>
                      )}
                    </div>

                    <div className="min-w-0">
                      <h3 className="font-display text-2xl font-bold tracking-tight">
                        {member.name}
                      </h3>
                      <p
                        className={`mt-0.5 font-mono-tech text-xs ${
                          isDual ? 'text-[#FF5A1F]' : 'text-[#FF5A1F]'
                        }`}
                      >
                        {isDual
                          ? 'Digital + Developer'
                          : member.teams[0] === 'digital'
                            ? 'Team Digital'
                            : 'Team Developer'}
                      </p>
                    </div>
                  </div>

                  <p
                    className={`mt-5 text-sm font-semibold leading-snug ${
                      isDual ? 'text-white' : 'text-[#14213D]'
                    }`}
                  >
                    {roleText}
                  </p>
                  <p
                    className={`mt-2 text-sm leading-relaxed ${
                      isDual ? 'text-white/75' : 'text-[#4a5568]'
                    }`}
                  >
                    {member.summary}
                  </p>
                </div>

                <div
                  className={`mt-6 flex flex-wrap gap-1.5 border-t pt-4 ${
                    isDual ? 'border-white/12' : 'border-[#14213D]/10'
                  }`}
                >
                  {member.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${
                        isDual
                          ? 'border border-white/15 bg-white/10 text-white'
                          : 'border border-[#14213D]/10 bg-[#F7F4EE] text-[#14213D]'
                      }`}
                    >
                      <span>{skill}</span>
                      {renderToolIcons(skill, isDual ? 'dark' : 'light', 12)}
                    </span>
                  ))}
                </div>
              </TiltCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
