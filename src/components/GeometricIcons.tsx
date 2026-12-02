import React from "react";

interface IconProps {
  className?: string;
}

export function ArrowRightIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      className={className}
    >
      <path
        d="M2.5 8H13.5M13.5 8L9 3.5M13.5 8L9 12.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function ArrowLeftIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      className={className}
    >
      <path
        d="M13.5 8H2.5M2.5 8L7 3.5M2.5 8L7 12.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function ArrowUpRightIcon({ className = "w-3.5 h-3.5" }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      className={`w-3.5 h-3.5 shrink-0 ${className}`}
    >
      <path
        d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function CloseIcon({ className = "w-3.5 h-3.5" }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      className={className}
    >
      <path
        d="M3.5 3.5L12.5 12.5M12.5 3.5L3.5 12.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function DownloadIcon({ className = "w-3.5 h-3.5" }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      className={className}
    >
      <path
        d="M8 2.5V11M8 11L4.5 7.5M8 11L11.5 7.5M3 13.5H13"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SoundWaveIcon({
  enabled,
  className = "w-3.5 h-3.5",
}: IconProps & { enabled: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      className={className}
    >
      <rect
        x="1.5"
        y={enabled ? "5" : "7"}
        width="2"
        height={enabled ? "6" : "2"}
        rx="1"
        fill="currentColor"
        className={enabled ? "sound-eq-1" : ""}
      />
      <rect
        x="5"
        y={enabled ? "2.5" : "7"}
        width="2"
        height={enabled ? "11" : "2"}
        rx="1"
        fill="currentColor"
        className={enabled ? "sound-eq-2" : ""}
      />
      <rect
        x="8.5"
        y={enabled ? "4" : "7"}
        width="2"
        height={enabled ? "8" : "2"}
        rx="1"
        fill="currentColor"
        className={enabled ? "sound-eq-3" : ""}
      />
      <rect
        x="12"
        y={enabled ? "1.5" : "7"}
        width="2"
        height={enabled ? "13" : "2"}
        rx="1"
        fill="currentColor"
        className={enabled ? "sound-eq-4" : ""}
      />
    </svg>
  );
}

export function TerminalSquareIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      className={className}
    >
      <rect
        x="1.5"
        y="2.5"
        width="13"
        height="11"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      <path
        d="M4.5 6L7 8.2L4.5 10.4M8.5 10.5H11.5"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="square"
      />
    </svg>
  );
}
