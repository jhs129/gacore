import * as React from "react";

type IconProps = {
  className?: string;
};

/** Right-pointing arrow used in CTAs and between event date badges. */
export const ArrowIcon = ({ className = "size-6" }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M4 12h15"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <path
      d="M13 6l6 6-6 6"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/** Clock icon for event time metadata. */
export const ClockIcon = ({ className = "size-6" }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
    <path
      d="M12 7v5l3.5 2"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/** Map-pin icon for event location metadata. */
export const LocationIcon = ({ className = "size-6" }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M12 21c4.5-4.2 7-7.6 7-11a7 7 0 1 0-14 0c0 3.4 2.5 6.8 7 11z"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <circle cx="12" cy="10" r="2.6" stroke="currentColor" strokeWidth="1.6" />
  </svg>
);

/** Chevron used by the FAQ accordion. */
export const ChevronIcon = ({ className = "size-3" }: IconProps) => (
  <svg className={className} viewBox="0 0 12 12" fill="none" aria-hidden="true">
    <path
      d="M2 4.5L6 8.5l4-4"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/** Patient-navigator icon for the support-services cards. */
export const NavigatorIcon = ({ className = "size-10" }: IconProps) => (
  <svg className={className} viewBox="0 0 40 40" fill="none" aria-hidden="true">
    <circle cx="14" cy="12" r="5" stroke="currentColor" strokeWidth="1.8" />
    <path
      d="M4 33c0-5.5 4.5-10 10-10s10 4.5 10 10"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    <path
      d="M27 14l4 4 6-7"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/** Support-group icon for the support-services cards. */
export const SupportIcon = ({ className = "size-10" }: IconProps) => (
  <svg className={className} viewBox="0 0 40 40" fill="none" aria-hidden="true">
    <path
      d="M20 33s-12-7-12-15a7 7 0 0 1 12-4.8A7 7 0 0 1 32 18c0 8-12 15-12 15z"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
  </svg>
);

/** Search icon for the support-services cards. */
export const SearchIcon = ({ className = "size-10" }: IconProps) => (
  <svg className={className} viewBox="0 0 40 40" fill="none" aria-hidden="true">
    <circle cx="17" cy="17" r="11" stroke="currentColor" strokeWidth="1.8" />
    <path
      d="M25 25l10 10"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>
);
