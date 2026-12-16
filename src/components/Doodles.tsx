/** The faint hand-drawn stars and clouds behind every screen of the app. */
export function Doodles() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 390 844"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      stroke="var(--color-doodle)"
      strokeWidth="7"
      strokeLinecap="round"
      strokeLinejoin="round"
      opacity="0.55"
    >
      <path d="M262 18l12 30 32 4-24 21 7 32-27-17-28 16 8-31-23-22 32-3z" />
      <path d="M40 210c18-22 52-20 62 4 22-10 46 8 38 32 20 10 14 40-10 40H46c-26 0-34-34-12-46-12-12-6-26 6-30z" />
      <path d="M300 330c30-10 60 14 50 44" />
      <path d="M318 520l9 22 24 3-18 16 5 24-20-13-21 12 6-23-17-16 24-2z" />
      <path d="M30 640c20-26 60-22 70 6 26-10 52 10 42 36 22 12 14 44-12 44H36c-28 0-38-36-14-50-12-14-4-30 8-36z" />
      <path d="M230 760c26-16 64-6 70 22" />
    </svg>
  );
}
