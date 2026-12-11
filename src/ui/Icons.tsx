import type { SVGProps } from 'react'

type P = SVGProps<SVGSVGElement>
const base = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
}

export const PhoneIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M5 3.5h3.5l2 5-2.5 1.6a11 11 0 0 0 5.9 5.9l1.6-2.5 5 2V19a2 2 0 0 1-2 2A17 17 0 0 1 3 5.5a2 2 0 0 1 2-2z" />
  </svg>
)
export const MailIcon = (p: P) => (
  <svg {...base} {...p}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3.5 6.5l8.5 6.5 8.5-6.5" />
  </svg>
)
export const ContactIcon = (p: P) => (
  <svg {...base} {...p}>
    <circle cx="9.5" cy="8" r="4" />
    <path d="M2.5 20.5a7 7 0 0 1 14 0M19 8v6M16 11h6" />
  </svg>
)
export const LinkedInIcon = (p: P) => (
  <svg {...base} {...p}>
    <rect x="3" y="3" width="18" height="18" rx="4" />
    <path d="M8 10.5v6M8 7.5v.01M11.5 16.5v-6M11.5 13.5a2.5 2.5 0 0 1 5 0v3" />
  </svg>
)
export const InstagramIcon = (p: P) => (
  <svg {...base} {...p}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.3" cy="6.7" r=".9" fill="currentColor" stroke="none" />
  </svg>
)
export const DocIcon = (p: P) => (
  <svg {...base} strokeWidth={1.5} {...p}>
    <path d="M6.5 3h8l4 4v14h-12z" />
    <path d="M14.5 3v4h4M9.5 12.5h6M9.5 16h6" />
  </svg>
)
export const ArrowIcon = (p: P) => (
  <svg {...base} strokeWidth={2} {...p}>
    <path d="M7 17L17 7" />
    <path d="M7 7h10v10" />
  </svg>
)
export const CloseIcon = (p: P) => (
  <svg {...base} strokeWidth={2} {...p}>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
)
