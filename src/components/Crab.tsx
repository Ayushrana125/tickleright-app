/** A friendly crab that waves one claw. Decorative only. */
export function Crab({ className = '' }: { className?: string }) {
  const shell = '#FFB45E';
  const shade = '#F29A3E';
  const line = '#9A4A0E';
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 96 72"
      className={className}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Legs */}
      <g stroke={line} strokeWidth="3">
        <path d="M30 50l-10 6-4 8" />
        <path d="M33 54l-6 8-1 6" />
        <path d="M66 50l10 6 4 8" />
        <path d="M63 54l6 8 1 6" />
      </g>

      {/* Left claw, resting */}
      <g>
        <path d="M30 44C22 40 18 34 17 28" stroke={line} strokeWidth="3" />
        <path
          d="M17 30c-8-1-12-8-10-14 2-5 8-7 12-4l-3 6 7 2c1 5-1 9-6 10z"
          fill={shell}
          stroke={line}
          strokeWidth="2.4"
        />
      </g>

      {/* Right claw, waving */}
      <g className="crab-wave">
        <path d="M66 44c8-4 12-10 13-16" stroke={line} strokeWidth="3" />
        <path
          d="M79 30c8-1 12-8 10-14-2-5-8-7-12-4l3 6-7 2c-1 5 1 9 6 10z"
          fill={shell}
          stroke={line}
          strokeWidth="2.4"
        />
      </g>

      {/* Eye stalks and eyes */}
      <g stroke={line} strokeWidth="2.6">
        <path d="M41 36l-3-14" />
        <path d="M55 36l3-14" />
      </g>
      <g className="crab-blink">
        <circle cx="38" cy="19" r="6.5" fill="#fff" stroke={line} strokeWidth="2.2" />
        <circle cx="58" cy="19" r="6.5" fill="#fff" stroke={line} strokeWidth="2.2" />
        <circle cx="39.2" cy="19.6" r="2.8" fill="#2E3350" />
        <circle cx="59.2" cy="19.6" r="2.8" fill="#2E3350" />
        <circle cx="40.2" cy="18.4" r="0.9" fill="#fff" />
        <circle cx="60.2" cy="18.4" r="0.9" fill="#fff" />
      </g>

      {/* Body */}
      <ellipse cx="48" cy="47" rx="22" ry="14" fill={shell} stroke={line} strokeWidth="2.6" />
      <path d="M31 51c6 6 28 6 34 0" stroke={shade} strokeWidth="3" />
      <circle cx="38" cy="48" r="3" fill="#F29185" opacity="0.8" />
      <circle cx="58" cy="48" r="3" fill="#F29185" opacity="0.8" />
      <path d="M43 45c2 3 8 3 10 0" stroke={line} strokeWidth="2.4" />
    </svg>
  );
}
