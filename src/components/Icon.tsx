/** One consistent set: 16px grid, 1.5 stroke, round caps. */
const paths = {
  work: (
    <>
      <rect x="2" y="5" width="12" height="8.5" rx="2" />
      <path d="M6 5V4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v1M2 9h12" />
    </>
  ),
  papers: (
    <>
      <path d="M4 2.5h5.5L12 5v8.5a.5.5 0 0 1-.5.5h-7a.5.5 0 0 1-.5-.5v-10.5a.5.5 0 0 1 .5-.5z" />
      <path d="M9.5 2.5V5H12M6 8h4M6 10.5h4" />
    </>
  ),
  experience: (
    <>
      <circle cx="4" cy="4" r="1.5" />
      <circle cx="12" cy="12" r="1.5" />
      <path d="M5.5 4H10a2 2 0 0 1 2 2v4.5M4 5.5V8a2 2 0 0 0 2 2h4.5" />
    </>
  ),
  about: (
    <>
      <circle cx="8" cy="5.5" r="2.5" />
      <path d="M3 13.5c.6-2.4 2.5-3.5 5-3.5s4.4 1.1 5 3.5" />
    </>
  ),
  award: (
    <>
      <circle cx="8" cy="6" r="3.5" />
      <path d="m5.7 8.6-1 4.9L8 12l3.3 1.5-1-4.9" />
    </>
  ),
  vault: (
    <>
      <path d="M8 2l5 1.8v4c0 3-2.1 5-5 6.2-2.9-1.2-5-3.2-5-6.2v-4z" />
      <path d="m5.8 8.2 1.6 1.6 2.8-3" />
    </>
  ),
  sparkle: <path d="M8 2l1.3 3.7L13 7l-3.7 1.3L8 12l-1.3-3.7L3 7l3.7-1.3zM12.5 11.5l.5 1.3 1.3.5-1.3.5-.5 1.3-.5-1.3-1.3-.5 1.3-.5z" />,
  dice: (
    <>
      <rect x="2.5" y="2.5" width="11" height="11" rx="3" />
      <circle cx="5.8" cy="5.8" r=".6" fill="currentColor" />
      <circle cx="10.2" cy="10.2" r=".6" fill="currentColor" />
      <circle cx="8" cy="8" r=".6" fill="currentColor" />
    </>
  ),
  send: <path d="M14 2 7 9M14 2l-4.5 12L7 9 2 6.5z" />,
  arrowUp: <path d="M8 13V3M4 7l4-4 4 4" />,
  copy: (
    <>
      <rect x="5.5" y="5.5" width="8" height="8" rx="1.5" />
      <path d="M10.5 3.5v-.5a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h.5" />
    </>
  ),
  mail: (
    <>
      <rect x="2" y="3.5" width="12" height="9" rx="2" />
      <path d="m2.5 5 5.5 4 5.5-4" />
    </>
  ),
  link: <path d="M6.5 9.5a2.5 2.5 0 0 0 3.5 0l2-2a2.5 2.5 0 0 0-3.5-3.5l-.5.5M9.5 6.5a2.5 2.5 0 0 0-3.5 0l-2 2a2.5 2.5 0 0 0 3.5 3.5l.5-.5" />,
  file: (
    <>
      <path d="M4 2.5h5.5L12 5v8.5a.5.5 0 0 1-.5.5h-7a.5.5 0 0 1-.5-.5v-10.5a.5.5 0 0 1 .5-.5z" />
      <path d="M9.5 2.5V5H12" />
    </>
  ),
  close: <path d="m4 4 8 8M12 4l-8 8" />,
  back: <path d="M7 3 3 7l4 4M3 7h8a3 3 0 0 1 3 3v3" />,
  lock: (
    <>
      <rect x="3.5" y="7" width="9" height="6.5" rx="1.5" />
      <path d="M5.5 7V5.5a2.5 2.5 0 0 1 5 0V7" />
    </>
  ),
  check: <path d="m3.5 8.5 3 3 6-7" />,
  external: <path d="M9 3h4v4M13 3 7.5 8.5M11 9.5v2.5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h2.5" />,
  roll: <path d="M13 8a5 5 0 1 1-1.5-3.6M13 2.5v3h-3" />,
} as const;

export type IconName = keyof typeof paths;

export function Icon({ name, size = 16 }: { name: IconName; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      focusable="false"
    >
      {paths[name]}
    </svg>
  );
}

/** Monogram mark: a drawn A in a rounded square. */
export function Mark({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" aria-hidden focusable="false">
      <rect width="28" height="28" rx="8" fill="currentColor" />
      <path d="M8.5 20 14 7.5 19.5 20M10.8 15.5h6.4" fill="none" stroke="var(--paper)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
