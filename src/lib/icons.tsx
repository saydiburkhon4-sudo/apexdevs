import type { ReactElement } from "react";

export const SERVICE_ICON_KEYS = [
  "web",
  "mobile",
  "design",
  "strategy",
  "api",
  "performance",
] as const;

export type ServiceIconKey = (typeof SERVICE_ICON_KEYS)[number];

export function ServiceIcon({ iconKey }: { iconKey: string }): ReactElement {
  const key = (SERVICE_ICON_KEYS.includes(iconKey as ServiceIconKey)
    ? iconKey
    : "web") as ServiceIconKey;

  const common = {
    className: "service-icon",
    viewBox: "0 0 44 44",
    fill: "none" as const,
    xmlns: "http://www.w3.org/2000/svg",
  };

  switch (key) {
    case "web":
      return (
        <svg {...common}>
          <rect x="4" y="8" width="36" height="24" rx="2" stroke="currentColor" strokeWidth="1.5" />
          <path d="M16 44H28M22 32V44" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M13 18L18 23L13 28" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M22 28H30" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "mobile":
      return (
        <svg {...common}>
          <rect x="12" y="2" width="20" height="40" rx="3" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="22" cy="36" r="1.5" fill="currentColor" />
          <path d="M18 8H26" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <rect x="17" y="14" width="10" height="12" rx="1" stroke="currentColor" strokeWidth="1.3" />
        </svg>
      );
    case "design":
      return (
        <svg {...common}>
          <rect x="4" y="4" width="36" height="36" rx="2" stroke="currentColor" strokeWidth="1.5" />
          <rect x="10" y="10" width="10" height="10" rx="1" stroke="currentColor" strokeWidth="1.3" />
          <rect x="24" y="10" width="10" height="10" rx="1" stroke="currentColor" strokeWidth="1.3" />
          <rect x="10" y="24" width="10" height="10" rx="1" stroke="currentColor" strokeWidth="1.3" />
          <path d="M24 29H34M29 24V34" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "strategy":
      return (
        <svg {...common}>
          <circle cx="22" cy="22" r="18" stroke="currentColor" strokeWidth="1.5" />
          <path d="M22 4V22L34 28" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "api":
      return (
        <svg {...common}>
          <path d="M8 14L2 22L8 30" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M36 14L42 22L36 30" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M26 8L18 36" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "performance":
      return (
        <svg {...common}>
          <path d="M22 4L6 24H22L18 40L38 18H22L22 4Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}
