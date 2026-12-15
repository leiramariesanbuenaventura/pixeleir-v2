import type { ReactNode } from "react";

type IconProps = { className?: string };

const Base = ({ className, children }: IconProps & { children: ReactNode }) => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
    className={className}
  >
    {children}
  </svg>
);

export const IconPencil = ({ className }: IconProps) => (
  <Base className={className}>
    <path d="M8 40l2-9L32 9a4 4 0 0 1 6 0l1 1a4 4 0 0 1 0 6L17 38l-9 2z" />
    <path d="M28 13l7 7M10 31l7 7" />
  </Base>
);

export const IconCode = ({ className }: IconProps) => (
  <Base className={className}>
    <path d="M17 14L7 24l10 10M31 14l10 10-10 10M27 9l-6 30" />
  </Base>
);

export const IconSearch = ({ className }: IconProps) => (
  <Base className={className}>
    <circle cx="21" cy="21" r="12" />
    <path d="M30 30l11 11M16 21h10M21 16v10" />
  </Base>
);

export const IconChat = ({ className }: IconProps) => (
  <Base className={className}>
    <path d="M7 10h34a2 2 0 0 1 2 2v20a2 2 0 0 1-2 2H22l-9 7v-7H7a2 2 0 0 1-2-2V12a2 2 0 0 1 2-2z" />
    <path d="M14 20h20M14 26h12" />
  </Base>
);

export const IconBulb = ({ className }: IconProps) => (
  <Base className={className}>
    <path d="M18 34c0-4-6-6-6-13a12 12 0 0 1 24 0c0 7-6 9-6 13z" />
    <path d="M18 40h12M20 44h8M24 2v3M6 8l3 3M42 8l-3 3" />
  </Base>
);

export const IconCursor = ({ className }: IconProps) => (
  <Base className={className}>
    <path d="M10 6l28 14-12 4-4 12L10 6z" />
    <path d="M27 27l10 10" />
  </Base>
);
