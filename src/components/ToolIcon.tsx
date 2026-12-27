import {
  siDavinciresolve,
  siHtml5,
  siCss,
  siJavascript,
  siReact,
  siNextdotjs,
  siTailwindcss,
  siTypescript,
  siNodedotjs,
  siExpress,
  siPython,
  siOpenjdk,
  siMongodb,
  siMysql,
  siPostgresql,
  siFirebase,
  siVercel,
  siGit,
  siGithub,
  siGoogleanalytics,
  siGooglesearchconsole,
  siSemrush,
  siMeta,
  siInstagram,
  siFacebook,
  siGoogleads,
  siMake,
  siGoogle,
  type SimpleIcon,
} from 'simple-icons';
import {
  Smartphone,
  Braces,
  ShieldCheck,
  CreditCard,
  CloudUpload,
  LayoutTemplate,
  MousePointerClick,
  SearchCheck,
  Gauge,
  Bot,
  Workflow,
  Cpu,
  Mail,
  UserPlus,
  Database,
  TrendingUp,
  Star,
  MapPin,
  Clapperboard,
  Sparkles,
  Share2,
  BarChart3,
  Palette,
} from 'lucide-react';
import { useId, type ReactNode } from 'react';

type Surface = 'light' | 'dark';

interface IconGlyphProps {
  icon: SimpleIcon;
  size?: number;
  surface?: Surface;
}

/** Renders an official simple-icons SVG with authentic brand color (contrast-boosted for dark navy). */
function BrandGlyph({ icon, size = 16, surface = 'light' }: IconGlyphProps) {
  const darkSurfaceOverrides: Record<string, string> = {
    '000000': '#FFFFFF', // Next.js, Vercel
    '0a0a0a': '#FFFFFF', // Express.js
    '181717': '#FFFFFF', // GitHub
    '233a51': '#FFFFFF', // DaVinci Resolve
    '0f1115': '#FFFFFF',
    '663399': '#B89BF5', // CSS3
    '6d00cc': '#C69BFF', // Make
    '4479a1': '#7CC4FA', // MySQL
    '4169e1': '#82B1FF', // PostgreSQL
  };
  const hex = icon.hex.toLowerCase();
  const fill =
    surface === 'dark' ? (darkSurfaceOverrides[hex] ?? `#${icon.hex}`) : `#${icon.hex}`;

  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      aria-label={icon.title}
      className="shrink-0"
      style={{ fill }}
    >
      <path d={icon.path} />
    </svg>
  );
}

/** Iconic multicolor Figma 5-shape brand mark */
function FigmaGlyph({ size = 16 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} role="img" aria-label="Figma" className="shrink-0">
      <path d="M8.5 2h3.5v7H8.5a3.5 3.5 0 0 1 0-7Z" fill="#F24E1E" />
      <path d="M12 2h3.5a3.5 3.5 0 0 1 0 7H12V2Z" fill="#FF7262" />
      <path d="M12 12.5a3.5 3.5 0 1 1 7 0 3.5 3.5 0 0 1-7 0Z" fill="#1ABCFE" />
      <path d="M5 12.5A3.5 3.5 0 0 1 8.5 9H12v7H8.5A3.5 3.5 0 0 1 5 12.5Z" fill="#A259FF" />
      <path d="M5 19.5A3.5 3.5 0 0 1 8.5 16H12v3.5a3.5 3.5 0 1 1-7 0Z" fill="#0ACF83" />
    </svg>
  );
}

/** Crisp Zapier geometric orange badge */
function ZapierGlyph({ size = 16 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} role="img" aria-label="Zapier" className="shrink-0">
      <rect width="24" height="24" rx="5" fill="#FF4F00" />
      <g stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round">
        <line x1="12" y1="5.2" x2="12" y2="18.8" />
        <line x1="5.2" y1="12" x2="18.8" y2="12" />
        <line x1="7.2" y1="7.2" x2="16.8" y2="16.8" />
        <line x1="16.8" y1="7.2" x2="7.2" y2="16.8" />
      </g>
    </svg>
  );
}

/** Crisp authentic Adobe square badges for Pr / Ae / Ai / Ps */
function AdobeBadge({
  letters,
  bg,
  fg,
  size = 18,
  title,
}: {
  letters: string;
  bg: string;
  fg: string;
  size?: number;
  title: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      role="img"
      aria-label={title}
      className="shrink-0"
    >
      <rect width="24" height="24" rx="5" fill={bg} stroke={fg} strokeWidth="0.9" strokeOpacity="0.45" />
      <text
        x="12"
        y="16.2"
        textAnchor="middle"
        fill={fg}
        fontSize="11.2"
        fontWeight="700"
        fontFamily="system-ui, -apple-system, sans-serif"
      >
        {letters}
      </text>
    </svg>
  );
}

/** Authentic Canva circular badge */
function CanvaGlyph({ size = 18 }: { size?: number }) {
  const gradId = useId();
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} role="img" aria-label="Canva" className="shrink-0">
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00C4CC" />
          <stop offset="100%" stopColor="#7D2AE8" />
        </linearGradient>
      </defs>
      <circle cx="12" cy="12" r="11" fill={`url(#${gradId})`} />
      <text
        x="12"
        y="16"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="12.5"
        fontStyle="italic"
        fontWeight="700"
        fontFamily="Georgia, serif"
      >
        C
      </text>
    </svg>
  );
}

/** Authentic CapCut double-ribbon mark */
function CapCutGlyph({ size = 18, surface = 'light' }: { size?: number; surface?: Surface }) {
  const stroke = surface === 'dark' ? '#FFFFFF' : '#14213D';
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      role="img"
      aria-label="CapCut"
      className="shrink-0"
    >
      <rect
        x="1.5"
        y="1.5"
        width="21"
        height="21"
        rx="5"
        fill={surface === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(20,33,61,0.08)'}
      />
      <path d="M5 7L19 15.5V18L5 9.5V7Z" fill={stroke} />
      <path d="M19 7L5 15.5V18L19 9.5V7Z" fill={stroke} fillOpacity="0.88" />
    </svg>
  );
}

/** Authentic Final Cut Pro rainbow clapperboard icon */
function FinalCutGlyph({ size = 18 }: { size?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      role="img"
      aria-label="Final Cut Pro"
      className="shrink-0"
    >
      <rect x="2" y="8" width="20" height="13" rx="3" fill="#1F2937" />
      <path d="M2 8.5L22 4.5V8.5H2Z" fill="#EC4899" />
      <rect x="3" y="5.6" width="3.5" height="3" transform="rotate(-12 3 5.6)" fill="#F59E0B" />
      <rect x="8.5" y="4.5" width="3.5" height="3" transform="rotate(-12 8.5 4.5)" fill="#10B981" />
      <rect x="14" y="3.4" width="3.5" height="3" transform="rotate(-12 14 3.4)" fill="#38BDF8" />
      <polygon points="10,11.5 16,14.5 10,17.5" fill="#F9FAFB" />
    </svg>
  );
}

/** OpenAI geometric knot mark */
function OpenAIGlyph({ size = 16, surface = 'light' }: { size?: number; surface?: Surface }) {
  const stroke = surface === 'dark' ? '#FFFFFF' : '#14213D';
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke={stroke}
      strokeWidth="1.7"
      strokeLinejoin="round"
      role="img"
      aria-label="OpenAI"
      className="shrink-0"
    >
      <polygon points="12,2.5 19.5,6.8 19.5,17.2 12,21.5 4.5,17.2 4.5,6.8" />
      <circle cx="12" cy="12" r="3.4" />
      <line x1="12" y1="2.5" x2="12" y2="8.6" />
      <line x1="19.5" y1="6.8" x2="14.9" y2="10.2" />
      <line x1="19.5" y1="17.2" x2="14.9" y2="13.8" />
      <line x1="12" y1="21.5" x2="12" y2="15.4" />
      <line x1="4.5" y1="17.2" x2="9.1" y2="13.8" />
      <line x1="4.5" y1="6.8" x2="9.1" y2="10.2" />
    </svg>
  );
}

/** Ahrefs brand square mark */
function AhrefsGlyph({ size = 16 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} role="img" aria-label="Ahrefs" className="shrink-0">
      <rect width="24" height="24" rx="5" fill="#FF8800" />
      <text
        x="12"
        y="17.2"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="16"
        fontWeight="800"
        fontFamily="system-ui, sans-serif"
      >
        a
      </text>
    </svg>
  );
}

/**
 * Returns one or more crisp trailing icons matching any tool or capability label
 * used across DigiWeb Solutions (Creative, Digital Marketing, Web & AI, Work).
 */
export function renderToolIcons(
  label: string,
  surface: Surface = 'light',
  size = 16
): ReactNode {
  const s = label.toLowerCase();
  const lucideClass = surface === 'dark' ? 'text-[#FF5A1F]' : 'text-[#FF5A1F]';
  const icons: ReactNode[] = [];

  // Exact Creative & Design Tools (ordered left-to-right to match combined labels like "Canva & Adobe Photoshop")
  if (s.includes('premiere')) {
    icons.push(<AdobeBadge key="pr" letters="Pr" bg="#00005B" fg="#9999FF" size={size + 2} title="Adobe Premiere Pro" />);
  }
  if (s.includes('after effects')) {
    icons.push(<AdobeBadge key="ae" letters="Ae" bg="#00005B" fg="#9999FF" size={size + 2} title="Adobe After Effects" />);
  }
  if (s.includes('canva')) {
    icons.push(<CanvaGlyph key="cnv" size={size + 2} />);
  }
  if (s.includes('illustrator')) {
    icons.push(<AdobeBadge key="ai" letters="Ai" bg="#330000" fg="#FF9A00" size={size + 2} title="Adobe Illustrator" />);
  }
  if (s.includes('photoshop')) {
    icons.push(<AdobeBadge key="ps" letters="Ps" bg="#001E36" fg="#31A8FF" size={size + 2} title="Adobe Photoshop" />);
  }
  if (s.includes('davinci')) {
    icons.push(<BrandGlyph key="dr" icon={siDavinciresolve} size={size} surface={surface} />);
  }
  if (s.includes('final cut')) {
    icons.push(<FinalCutGlyph key="fcp" size={size + 2} />);
  }
  if (s.includes('capcut')) {
    icons.push(<CapCutGlyph key="cc" size={size + 2} surface={surface} />);
  }
  if (s.includes('figma')) {
    icons.push(<FigmaGlyph key="fig" size={size + 1} />);
  }

  // Web & AI Stack Tools
  if (s.includes('html5')) icons.push(<BrandGlyph key="html" icon={siHtml5} size={size} surface={surface} />);
  if (s.includes('css3')) icons.push(<BrandGlyph key="css" icon={siCss} size={size} surface={surface} />);
  if (s.includes('javascript')) icons.push(<BrandGlyph key="js" icon={siJavascript} size={size} surface={surface} />);
  if (s.includes('react')) icons.push(<BrandGlyph key="react" icon={siReact} size={size} surface={surface} />);
  if (s.includes('next.js')) icons.push(<BrandGlyph key="next" icon={siNextdotjs} size={size} surface={surface} />);
  if (s.includes('tailwind')) icons.push(<BrandGlyph key="tw" icon={siTailwindcss} size={size} surface={surface} />);
  if (s.includes('typescript')) icons.push(<BrandGlyph key="ts" icon={siTypescript} size={size} surface={surface} />);
  if (s.includes('node.js')) icons.push(<BrandGlyph key="node" icon={siNodedotjs} size={size} surface={surface} />);
  if (s.includes('express')) icons.push(<BrandGlyph key="exp" icon={siExpress} size={size} surface={surface} />);
  if (s.includes('python')) icons.push(<BrandGlyph key="py" icon={siPython} size={size} surface={surface} />);
  if (s === 'java') icons.push(<BrandGlyph key="java" icon={siOpenjdk} size={size} surface={surface} />);
  if (s.includes('mongodb')) icons.push(<BrandGlyph key="mongo" icon={siMongodb} size={size} surface={surface} />);
  if (s.includes('mysql')) icons.push(<BrandGlyph key="mysql" icon={siMysql} size={size} surface={surface} />);
  if (s.includes('postgresql')) icons.push(<BrandGlyph key="pg" icon={siPostgresql} size={size} surface={surface} />);
  if (s.includes('firebase')) icons.push(<BrandGlyph key="fb" icon={siFirebase} size={size} surface={surface} />);
  if (s.includes('vercel')) icons.push(<BrandGlyph key="vcl" icon={siVercel} size={size} surface={surface} />);
  if (s === 'git') icons.push(<BrandGlyph key="git" icon={siGit} size={size} surface={surface} />);
  if (s.includes('github')) icons.push(<BrandGlyph key="gh" icon={siGithub} size={size} surface={surface} />);
  if (s.includes('openai')) icons.push(<OpenAIGlyph key="oai" size={size} surface={surface} />);

  // Digital Marketing & Growth Brand Icons
  if (s.includes('google analytics') || s === 'ga4') {
    icons.push(<BrandGlyph key="ga4" icon={siGoogleanalytics} size={size} surface={surface} />);
  }
  if (s.includes('search console')) {
    icons.push(<BrandGlyph key="gsc" icon={siGooglesearchconsole} size={size} surface={surface} />);
  }
  if (s.includes('semrush')) {
    icons.push(<BrandGlyph key="sem" icon={siSemrush} size={size} surface={surface} />);
  }
  if (s.includes('ahrefs')) {
    icons.push(<AhrefsGlyph key="ah" size={size} />);
  }
  if (s.includes('meta')) {
    icons.push(<BrandGlyph key="meta" icon={siMeta} size={size} surface={surface} />);
  }
  if (s.includes('instagram')) {
    icons.push(<BrandGlyph key="ig" icon={siInstagram} size={size} surface={surface} />);
  }
  if (s.includes('facebook')) {
    icons.push(<BrandGlyph key="fbook" icon={siFacebook} size={size} surface={surface} />);
  }
  if (s.includes('google ads')) {
    icons.push(<BrandGlyph key="gads" icon={siGoogleads} size={size} surface={surface} />);
  }
  if (s.includes('google business')) {
    icons.push(<BrandGlyph key="gbp" icon={siGoogle} size={size} surface={surface} />);
  }
  if (s.includes('zapier')) {
    icons.push(<ZapierGlyph key="zap" size={size + 1} />);
  }
  if (s.includes('make automation') || s === 'make') {
    icons.push(<BrandGlyph key="make" icon={siMake} size={size} surface={surface} />);
  }

  // Clean Lucide fallback icons for non-brand capability items
  if (icons.length === 0) {
    if (s.includes('responsive') || s.includes('mobile')) {
      icons.push(<Smartphone key="mob" size={size} className={lucideClass} aria-hidden="true" />);
    } else if (s.includes('rest api')) {
      icons.push(<Braces key="api" size={size} className={lucideClass} aria-hidden="true" />);
    } else if (s.includes('auth')) {
      icons.push(<ShieldCheck key="auth" size={size} className={lucideClass} aria-hidden="true" />);
    } else if (s.includes('payment')) {
      icons.push(<CreditCard key="pay" size={size} className={lucideClass} aria-hidden="true" />);
    } else if (s.includes('cloud')) {
      icons.push(<CloudUpload key="cld" size={size} className={lucideClass} aria-hidden="true" />);
    } else if (s.includes('ui/ux') || s.includes('landing')) {
      icons.push(<LayoutTemplate key="ui" size={size} className={lucideClass} aria-hidden="true" />);
    } else if (s.includes('performance') || s.includes('optimization') && s.includes('campaign')) {
      icons.push(<Gauge key="perf" size={size} className={lucideClass} aria-hidden="true" />);
    } else if (s.includes('seo') || s.includes('keyword')) {
      icons.push(<SearchCheck key="seo" size={size} className={lucideClass} aria-hidden="true" />);
    } else if (s.includes('chatbot')) {
      icons.push(<Bot key="bot" size={size} className={lucideClass} aria-hidden="true" />);
    } else if (s.includes('workflow')) {
      icons.push(<Workflow key="wf" size={size} className={lucideClass} aria-hidden="true" />);
    } else if (s.includes('ai')) {
      icons.push(<Cpu key="cpu" size={size} className={lucideClass} aria-hidden="true" />);
    } else if (s.includes('email')) {
      icons.push(<Mail key="mail" size={size} className={lucideClass} aria-hidden="true" />);
    } else if (s.includes('lead')) {
      icons.push(<UserPlus key="lead" size={size} className={lucideClass} aria-hidden="true" />);
    } else if (s.includes('crm')) {
      icons.push(<Database key="crm" size={size} className={lucideClass} aria-hidden="true" />);
    } else if (s.includes('ppc') || s.includes('conversion')) {
      icons.push(<MousePointerClick key="ppc" size={size} className={lucideClass} aria-hidden="true" />);
    } else if (s.includes('video') || s.includes('reel')) {
      icons.push(<Clapperboard key="vid" size={size} className={lucideClass} aria-hidden="true" />);
    } else if (s.includes('creative') || s.includes('brand')) {
      icons.push(<Palette key="pal" size={size} className={lucideClass} aria-hidden="true" />);
    } else if (s.includes('social')) {
      icons.push(<Share2 key="soc" size={size} className={lucideClass} aria-hidden="true" />);
    } else if (s.includes('content')) {
      icons.push(<Sparkles key="cnt" size={size} className={lucideClass} aria-hidden="true" />);
    } else if (s.includes('reputation')) {
      icons.push(<Star key="star" size={size} className={lucideClass} aria-hidden="true" />);
    } else if (s.includes('local')) {
      icons.push(<MapPin key="map" size={size} className={lucideClass} aria-hidden="true" />);
    } else {
      icons.push(<BarChart3 key="bar" size={size} className={lucideClass} aria-hidden="true" />);
      if (s.includes('growth')) {
        icons.length = 0;
        icons.push(<TrendingUp key="tr" size={size} className={lucideClass} aria-hidden="true" />);
      }
    }
  }

  return <span className="inline-flex shrink-0 items-center gap-1.5">{icons}</span>;
}
