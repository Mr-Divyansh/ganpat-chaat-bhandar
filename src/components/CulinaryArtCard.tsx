import type { CulinaryArtVariant } from '../types';

interface CulinaryArtCardProps {
  variant: CulinaryArtVariant;
  title: string;
  subtitle?: string;
  className?: string;
}

const VARIANT_PALETTE: Record<
  CulinaryArtVariant,
  { bg: string; accent: string; ink: string; secondary: string; label: string }
> = {
  chaat: {
    bg: 'bg-[radial-gradient(circle_at_30%_25%,#6E2411_0%,#2C130C_68%,#180D09_100%)]',
    accent: '#F2A93B',
    ink: '#FFF6E6',
    secondary: '#E86B22',
    label: 'Chaat Craft',
  },
  golgappe: {
    bg: 'bg-[radial-gradient(circle_at_30%_25%,#2A6648_0%,#143323_68%,#0D1F16_100%)]',
    accent: '#F2A93B',
    ink: '#FFF6E6',
    secondary: '#E86B22',
    label: 'Pani Puri',
  },
  dosa: {
    bg: 'bg-[radial-gradient(circle_at_30%_25%,#8A4A14_0%,#3C1E0B_68%,#1C0F08_100%)]',
    accent: '#F2A93B',
    ink: '#FFF6E6',
    secondary: '#FFF6E6',
    label: 'South Indian',
  },
  momos: {
    bg: 'bg-[radial-gradient(circle_at_30%_25%,#912714_0%,#3F120C_68%,#1A0A08_100%)]',
    accent: '#F2A93B',
    ink: '#FFF6E6',
    secondary: '#FFF6E6',
    label: 'Steamed Basket',
  },
  chinese: {
    bg: 'bg-[radial-gradient(circle_at_30%_25%,#A13514_0%,#3B140C_68%,#1B0C08_100%)]',
    accent: '#FFE3A3',
    ink: '#FFF6E6',
    secondary: '#E86B22',
    label: 'Wok Tossed',
  },
  sweets: {
    bg: 'bg-[radial-gradient(circle_at_30%_25%,#9B6418_0%,#47280B_68%,#201308_100%)]',
    accent: '#FFE3A3',
    ink: '#FFF6E6',
    secondary: '#E86B22',
    label: 'Mithai',
  },
  beverages: {
    bg: 'bg-[radial-gradient(circle_at_30%_25%,#1E6650_0%,#103329_68%,#0A1C17_100%)]',
    accent: '#F2A93B',
    ink: '#FFF6E6',
    secondary: '#F0D29A',
    label: 'Chilled Pour',
  },
  pavbhaji: {
    bg: 'bg-[radial-gradient(circle_at_30%_25%,#A93215_0%,#48150A_68%,#1E0B07_100%)]',
    accent: '#F2A93B',
    ink: '#FFF6E6',
    secondary: '#FFF6E6',
    label: 'Warm Skillet',
  },
};

function CulinaryGlyph({
  variant,
  accent,
  secondary,
}: {
  variant: CulinaryArtVariant;
  accent: string;
  secondary: string;
}) {
  switch (variant) {
    case 'momos':
      return (
        <svg viewBox="0 0 120 90" fill="none" className="w-24 h-20 opacity-90" aria-hidden="true">
          <ellipse cx="60" cy="64" rx="44" ry="12" stroke={secondary} strokeWidth="1.5" />
          <path d="M22 64V48C22 48 38 38 60 38C82 38 98 48 98 48V64" stroke={secondary} strokeWidth="1.5" />
          <path d="M36 46C36 33 48 27 54 34C58 26 68 27 72 34C78 29 86 35 84 46" stroke={accent} strokeWidth="1.8" strokeLinecap="round" />
          <path d="M47 45C48 39 51 35 55 34M61 45C61 39 62 35 63 32M73 45C73 39 71 36 69 34" stroke={accent} strokeWidth="1.3" strokeLinecap="round" />
          <path d="M46 18C44 13 48 10 46 6M60 15C58 10 62 7 60 3M74 18C72 13 76 10 74 6" stroke={secondary} strokeOpacity="0.65" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'chinese':
      return (
        <svg viewBox="0 0 120 90" fill="none" className="w-24 h-20 opacity-90" aria-hidden="true">
          <path d="M24 44H96C94 64 78 76 60 76C42 76 26 64 24 44Z" stroke={secondary} strokeWidth="1.6" />
          <path d="M38 44C42 32 54 28 66 34C76 29 85 35 84 44" stroke={accent} strokeWidth="1.6" strokeLinecap="round" />
          <line x1="66" y1="35" x2="102" y2="14" stroke={accent} strokeWidth="1.8" strokeLinecap="round" />
          <line x1="72" y1="39" x2="105" y2="23" stroke={secondary} strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="48" cy="39" r="2.2" fill={accent} />
          <circle cx="58" cy="36" r="2" fill={secondary} />
        </svg>
      );
    case 'sweets':
      return (
        <svg viewBox="0 0 120 90" fill="none" className="w-24 h-20 opacity-90" aria-hidden="true">
          <ellipse cx="60" cy="62" rx="40" ry="11" stroke={secondary} strokeWidth="1.5" />
          <circle cx="46" cy="52" r="11" stroke={accent} strokeWidth="1.8" />
          <circle cx="72" cy="52" r="11" stroke={accent} strokeWidth="1.8" />
          <circle cx="59" cy="37" r="11" stroke={accent} strokeWidth="1.8" />
          <path d="M59 19L61 23L65 25L61 27L59 31L57 27L53 25L57 23L59 19Z" fill={secondary} />
        </svg>
      );
    case 'beverages':
      return (
        <svg viewBox="0 0 120 90" fill="none" className="w-24 h-20 opacity-90" aria-hidden="true">
          <path d="M44 22H76L72 74H48L44 22Z" stroke={secondary} strokeWidth="1.6" strokeLinejoin="round" />
          <line x1="46" y1="34" x2="74" y2="34" stroke={accent} strokeWidth="1.5" />
          <path d="M52 22C54 14 60 11 66 13C64 20 59 23 52 22Z" stroke={accent} strokeWidth="1.5" />
          <path d="M42 74H78" stroke={secondary} strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="55" cy="48" r="2" fill={accent} />
          <circle cx="66" cy="57" r="1.8" fill={secondary} />
        </svg>
      );
    case 'dosa':
      return (
        <svg viewBox="0 0 120 90" fill="none" className="w-24 h-20 opacity-90" aria-hidden="true">
          <ellipse cx="60" cy="60" rx="44" ry="13" stroke={secondary} strokeWidth="1.5" />
          <path d="M26 52L90 36C95 40 94 49 88 53L28 62C22 60 22 55 26 52Z" stroke={accent} strokeWidth="1.8" />
          <ellipse cx="89" cy="44" rx="5" ry="9" stroke={accent} strokeWidth="1.4" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 120 90" fill="none" className="w-24 h-20 opacity-90" aria-hidden="true">
          <path d="M24 48H96C93 66 78 76 60 76C42 76 27 66 24 48Z" stroke={secondary} strokeWidth="1.6" />
          <path d="M34 48C38 33 50 26 60 26C70 26 82 33 86 48" stroke={accent} strokeWidth="1.8" />
          <circle cx="50" cy="39" r="2.2" fill={secondary} />
          <circle cx="63" cy="34" r="2.2" fill={accent} />
          <circle cx="71" cy="41" r="2" fill={secondary} />
        </svg>
      );
  }
}

export function CulinaryArtCard({
  variant,
  title,
  subtitle,
  className = '',
}: CulinaryArtCardProps) {
  const theme = VARIANT_PALETTE[variant];

  return (
    <div
      className={`relative overflow-hidden flex flex-col items-center justify-center p-6 text-center dark-grain ${theme.bg} ${className}`}
    >
      <div
        className="absolute inset-3 border border-[#D6A45A]/20 pointer-events-none"
        aria-hidden="true"
      />
      <CulinaryGlyph
        variant={variant}
        accent={theme.accent}
        secondary={theme.secondary}
      />
      <p className="mt-2 text-[11px] font-medium tracking-[0.2em] uppercase text-[#D6A45A]">
        {subtitle || theme.label}
      </p>
      <p className="mt-1 font-display text-lg font-medium text-[#FFF8ED] leading-snug max-w-[20ch] text-balance">
        {title}
      </p>
    </div>
  );
}
