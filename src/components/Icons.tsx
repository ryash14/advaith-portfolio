import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;
const base = { width: 18, height: 18, viewBox: "0 0 24 24", fill: "none", "aria-hidden": true } as const;
const stroke = { stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export const DocIcon = (p: P) => (
  <svg {...base} {...p}>
    <path {...stroke} d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
    <path {...stroke} d="M14 3v5h5M9 13h6M9 17h6" />
  </svg>
);
export const LinkedInIcon = (p: P) => (
  <svg {...base} {...p}>
    <rect {...stroke} x="3" y="3" width="18" height="18" rx="3" />
    <path {...stroke} d="M8 10.5V16M8 7.6v.1M12 16v-3.2c0-1.4.9-2.3 2.1-2.3s1.9.9 1.9 2.3V16M12 10.5V16" />
  </svg>
);
export const GitHubIcon = (p: P) => (
  <svg {...base} {...p}>
    <path
      fill="currentColor"
      d="M12 2.5a9.5 9.5 0 0 0-3 18.5c.47.09.65-.2.65-.46v-1.6c-2.64.57-3.2-1.27-3.2-1.27-.43-1.1-1.05-1.39-1.05-1.39-.86-.59.07-.58.07-.58.95.07 1.45.98 1.45.98.85 1.45 2.22 1.03 2.76.79.09-.61.33-1.03.6-1.27-2.1-.24-4.32-1.05-4.32-4.69 0-1.03.37-1.88.98-2.54-.1-.24-.42-1.2.09-2.5 0 0 .8-.26 2.6.97a9 9 0 0 1 4.74 0c1.8-1.23 2.6-.97 2.6-.97.51 1.3.19 2.26.09 2.5.61.66.98 1.51.98 2.54 0 3.65-2.22 4.45-4.34 4.68.34.3.65.88.65 1.78v2.63c0 .26.17.56.66.46A9.5 9.5 0 0 0 12 2.5Z"
    />
  </svg>
);
export const ScholarIcon = (p: P) => (
  <svg {...base} {...p}>
    <path {...stroke} d="M3 9.5 12 5l9 4.5-9 4.5z" />
    <path {...stroke} d="M7 11.5V15c0 1.4 2.2 2.5 5 2.5s5-1.1 5-2.5v-3.5M21 9.5V14" />
  </svg>
);
export const SunIcon = (p: P) => (
  <svg {...base} {...p}>
    <circle {...stroke} cx="12" cy="12" r="4" />
    <path {...stroke} d="M12 2.5v2M12 19.5v2M4.6 4.6 6 6M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4" />
  </svg>
);
export const MoonIcon = (p: P) => (
  <svg {...base} {...p}>
    <path {...stroke} d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
  </svg>
);
export const ArrowUpRight = (p: P) => (
  <svg {...base} width={14} height={14} {...p}>
    <path {...stroke} d="M7 17 17 7M8 7h9v9" />
  </svg>
);
export const ArrowRight = (p: P) => (
  <svg {...base} width={16} height={16} {...p}>
    <path {...stroke} d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);
export const CopyIcon = (p: P) => (
  <svg {...base} width={15} height={15} {...p}>
    <rect {...stroke} x="8" y="8" width="12" height="12" rx="2.5" />
    <path {...stroke} d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
  </svg>
);
export const CheckIcon = (p: P) => (
  <svg {...base} width={15} height={15} {...p}>
    <path {...stroke} d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);
export const ChevronDown = (p: P) => (
  <svg {...base} width={16} height={16} {...p}>
    <path {...stroke} d="m6 9 6 6 6-6" />
  </svg>
);
export const MenuIcon = (p: P) => (
  <svg {...base} {...p}>
    <path {...stroke} d="M4 8h16M4 16h16" />
  </svg>
);
export const CloseIcon = (p: P) => (
  <svg {...base} {...p}>
    <path {...stroke} d="M6 6l12 12M18 6 6 18" />
  </svg>
);
export const MailIcon = (p: P) => (
  <svg {...base} {...p}>
    <rect {...stroke} x="3" y="5" width="18" height="14" rx="2.5" />
    <path {...stroke} d="m4 7 8 6 8-6" />
  </svg>
);
