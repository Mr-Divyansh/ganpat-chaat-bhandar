interface BrandMarkProps {
  inverted?: boolean;
  compact?: boolean;
}

export function BrandMark({ inverted = false, compact = false }: BrandMarkProps) {
  const strokeColor = inverted ? '#D6A45A' : '#E86B22';
  const textColor = inverted ? 'text-[#FFF8ED]' : 'text-[#191714]';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      {/* Custom geometric lotus-and-brass-bowl emblem inspired by Indian culinary heritage */}
      <svg
        width="30"
        height="30"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M18 5C19.8 8.2 21 10.6 21 12.6C21 14.3 19.7 15.6 18 15.6C16.3 15.6 15 14.3 15 12.6C15 10.6 16.2 8.2 18 5Z"
          fill={strokeColor}
          fillOpacity="0.92"
        />
        <path
          d="M11.5 9.5C13.6 10.8 14.8 12.4 14.5 14.2C14.3 15.2 13.6 15.9 12.8 16.1"
          stroke={strokeColor}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M24.5 9.5C22.4 10.8 21.2 12.4 21.5 14.2C21.7 15.2 22.4 15.9 23.2 16.1"
          stroke={strokeColor}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M6.5 19H29.5C29 25.1 24.1 29.2 18 29.2C11.9 29.2 7 25.1 6.5 19Z"
          stroke={inverted ? '#FFF8ED' : '#191714'}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M11.5 23.2C13.4 24.6 15.7 25.3 18 25.3C20.3 25.3 22.6 24.6 24.5 23.2"
          stroke={strokeColor}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <line
          x1="12.5"
          y1="31.5"
          x2="23.5"
          y2="31.5"
          stroke={strokeColor}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>

      <span className={`font-display text-lg sm:text-xl font-semibold tracking-tight leading-none ${textColor}`}>
        {compact ? 'Ganpat Chaat' : 'Ganpat Chaat Bhandar'}
      </span>
    </span>
  );
}
