interface SchoolCrestProps {
  className?: string;
  variant?: 'default' | 'inverted';
}

export function SchoolCrest({ className = 'w-10 h-10', variant = 'default' }: SchoolCrestProps) {
  const shieldFill = variant === 'inverted' ? '#FAF8F5' : '#1B4332';
  const innerStroke = variant === 'inverted' ? '#D97706' : '#E5B454';
  const motifColor = variant === 'inverted' ? '#1B4332' : '#FAF8F5';
  const crossColor = variant === 'inverted' ? '#B45309' : '#F59E0B';

  return (
    <svg
      viewBox="0 0 64 72"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Good Shepherd Nursery & Primary School Crest"
      role="img"
    >
      {/* Outer Shield */}
      <path
        d="M32 3L6 12.5V34C6 51 17.5 62.5 32 69C46.5 62.5 58 51 58 34V12.5L32 3Z"
        fill={shieldFill}
        stroke={innerStroke}
        strokeWidth="2.5"
      />
      {/* Inner Hairline Shield */}
      <path
        d="M32 8.5L11.5 16V33.5C11.5 47.4 20.6 57.1 32 62.8C43.4 57.1 52.5 47.4 52.5 33.5V16L32 8.5Z"
        stroke={innerStroke}
        strokeWidth="1"
        strokeOpacity="0.65"
      />
      {/* Cross */}
      <rect x="29.7" y="13.5" width="4.6" height="19" rx="1" fill={crossColor} />
      <rect x="24" y="18.5" width="16" height="4.4" rx="1" fill={crossColor} />
      {/* Open Book */}
      <path
        d="M32 36.5C27.8 34.4 22.8 34.1 17.5 35.6V45.2C22.8 43.9 27.8 44.3 32 46.5C36.2 44.3 41.2 43.9 46.5 45.2V35.6C41.2 34.1 36.2 34.4 32 36.5Z"
        fill={motifColor}
      />
      <path
        d="M32 36.5V46.5"
        stroke={shieldFill}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* GSNPS Monogram */}
      <text
        x="32"
        y="56"
        textAnchor="middle"
        fill={innerStroke}
        fontSize="8.5"
        fontWeight="700"
        letterSpacing="1.2"
        fontFamily="Plus Jakarta Sans, system-ui, sans-serif"
      >
        GSNPS
      </text>
    </svg>
  );
}
