interface BrandMarkProps {
  /** 'light' = navy D + orange signal (for cream/white); 'dark' = white D + orange signal (for navy) */
  tone?: 'light' | 'dark';
  className?: string;
}

/**
 * Exact geometric DigiWeb Solutions emblem matching logo.jpeg:
 * - Three stacked blocks (interface, orange signal, data)
 * - Sweeping semicircle curve (marketing reach)
 */
export function BrandMark({ tone = 'light', className = 'h-9 w-auto' }: BrandMarkProps) {
  const mainColor = tone === 'light' ? '#14213D' : '#FFFFFF';
  const signalColor = '#FF5A1F';

  return (
    <svg
      viewBox="0 0 88 88"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Top block: Interface */}
      <rect x="4" y="6" width="21" height="21" fill={mainColor} />
      {/* Middle block: Orange Signal */}
      <rect x="4" y="33.5" width="21" height="21" fill={signalColor} />
      {/* Bottom block: Data */}
      <rect x="4" y="61" width="21" height="21" fill={mainColor} />
      {/* Right sweeping arc: Marketing Reach */}
      <path
        d="M35 6H45C68.2 6 84 21.8 84 44C84 66.2 68.2 82 45 82H35V61.5H44.5C55.8 61.5 63.5 54.4 63.5 44C63.5 33.6 55.8 26.5 44.5 26.5H35V6Z"
        fill={mainColor}
      />
    </svg>
  );
}

interface BrandLockupProps {
  tone?: 'light' | 'dark';
  size?: 'sm' | 'md';
}

/**
 * Full DigiWeb SOLUTIONS wordmark lockup using Sora Bold & Regular.
 */
export function BrandLockup({ tone = 'light', size = 'sm' }: BrandLockupProps) {
  const textColor = tone === 'light' ? 'text-[#14213D]' : 'text-white';
  const subColor = tone === 'light' ? 'text-[#14213D]/80' : 'text-white/80';

  return (
    <span className="inline-flex items-center gap-3 select-none">
      <BrandMark tone={tone} className={size === 'sm' ? 'h-9 w-9' : 'h-12 w-12'} />
      <span className="flex flex-col leading-none">
        <span
          className={`font-logo font-bold tracking-[-0.03em] ${
            size === 'sm' ? 'text-[1.25rem]' : 'text-[1.65rem]'
          } ${textColor}`}
        >
          DigiWeb
        </span>
        <span
          className={`font-logo font-normal uppercase ${
            size === 'sm'
              ? 'mt-1 text-[0.58rem] tracking-[0.42em]'
              : 'mt-1.5 text-[0.72rem] tracking-[0.44em]'
          } ${subColor}`}
        >
          Solutions
        </span>
      </span>
    </span>
  );
}
