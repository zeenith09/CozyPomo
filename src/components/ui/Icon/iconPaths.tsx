import type { ReactNode } from "react";

export type IconName =
  | "star"
  | "pin"
  | "image"
  | "play"
  | "pause"
  | "reset"
  | "skip"
  | "gear"
  | "close"
  | "left"
  | "right"
  | "sun"
  | "moon"
  | "heart";

export const ICON_PATHS: Record<IconName, ReactNode> = {
  star: (
    <path
      d="M12 2C12.6 8.4 15.6 11.4 22 12 15.6 12.6 12.6 15.6 12 22 11.4 15.6 8.4 12.6 2 12 8.4 11.4 11.4 8.4 12 2Z"
      fill="currentColor"
      stroke="none"
    />
  ),
  pin: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 8h18m-4 4h-5v5m5-5-5 5" />
    </>
  ),
  image: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <circle cx="8.5" cy="9" r="1" />
      <path d="m3 17 5-4 4 3 4-5 5 5" />
    </>
  ),
  play: <path d="m8 5 12 7-12 7z" fill="currentColor" />,
  pause: <path d="M9 5v14m6-14v14" strokeWidth="3" />,
  reset: <path d="M4 11a8 8 0 1 1 2 7M4 5v6h6" />,
  skip: (
    <>
      <path d="m5 5 10 7L5 19z" fill="currentColor" />
      <path d="M19 5v14" />
    </>
  ),
  gear: (
    <>
      <path
        d="m9 3-.7 2.3-2 .9L4 5.8l-1.5 2.6L4 10.2v2.6l-1.5 1.8L4 17.2l2.3-.4 2 .9L9 20h3l.7-2.3 2-.9 2.3.4 1.5-2.6-1.5-1.8v-2.6l1.5-1.8L17 5.8l-2.3.4-2-.9L12 3Z"
        transform="translate(1.5 .5)"
      />
      <circle cx="12" cy="12" r="2.6" />
    </>
  ),
  close: <path d="m6 6 12 12M18 6 6 18" />,
  left: <path d="m15 5-7 7 7 7" />,
  right: <path d="m9 5 7 7-7 7" />,
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
    </>
  ),
  moon: <path d="M20.5 15A9 9 0 0 1 9 3.5 9 9 0 1 0 20.5 15Z" />,
  heart: (
    <path
      d="M3 5h7v2h4V5h7v2h2v7h-2v2h-2v2h-2v2h-3v2h-4v-2H7v-2H5v-2H3v-2H1V7h2z"
      fill="currentColor"
      stroke="none"
    />
  ),
};
