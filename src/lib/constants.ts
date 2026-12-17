import type { Phase, Preferences, Theme, TimingKey } from "./types";

export const STORAGE_KEY = "study-buddy-preferences";
export const DOCUMENT_TITLE = "Study Buddy — A cozy Pomodoro timer";
export const BRAND = { name: "study buddy", suffix: ".love" };

export const DEFAULT_PREFERENCES: Preferences = {
  focus: 25,
  short: 5,
  long: 10,
  rounds: 4,
  theme: "pink",
  dark: false,
};

export const THEMES: readonly Theme[] = ["pink", "blue", "purple", "green"];

export const PHASES: readonly { id: Phase; label: string; hint: string }[] = [
  { id: "focus", label: "Focus", hint: "A little focus goes a long way." },
  { id: "short", label: "Short break", hint: "Take a breath and stretch a little." },
  { id: "long", label: "Long break", hint: "You earned some extra rest." },
];

export const TIMING_KEYS: readonly TimingKey[] = ["focus", "short", "long", "rounds"];

export const TIMING_LIMITS: Record<TimingKey, { min: number; max: number }> = {
  focus: { min: 1, max: 120 },
  short: { min: 1, max: 120 },
  long: { min: 1, max: 120 },
  rounds: { min: 1, max: 12 },
};

export const TIMING_FIELDS: readonly { id: TimingKey; label: string }[] = [
  ...PHASES.map(({ id, label }) => ({ id, label: `${label} minutes` })),
  { id: "rounds", label: "Focus sessions per set" },
];

export const TIMER_TICK_MS = 200;

// Where a cam's character (or a user's custom art) sits inside the 440x214 scene.
export const CAM_SCENE = { width: 440, height: 214 };
export const CAM_SLOT = { x: 140, y: 26, width: 160, height: 168 };

export const WINDOW_DOT_COLORS = ["#f5bfe1", "#d4b9f6", "#add9f6"];

export const DESKTOP_HASH = "#desktop";
export const DESKTOP_BASE_WIDTH = 430;
export const DESKTOP_RESIZE_STEP = 0.1;

export const FLOAT_BUTTON_ID = "float-widget";
export const FLOAT_WINDOW = { width: 430, height: 630 };
export const FLOAT_POPUP_FEATURES = "popup,width=430,height=660";

export const NOTICES = {
  popupBlocked:
    "Could not open a floating window. Open this app in its own browser tab and allow pop-ups, then try again.",
  openFailed:
    "Could not open the companion window. Try from the published app in its own browser tab.",
  popupOpened:
    "Separate window opened. To keep it on top in Ubuntu, try Alt+Space → Always on Top in that window.",
} as const;

export const CUSTOM_ART_NAME = "Pasted study buddy art";

export const PAGE_DECORATIONS = [
  { icon: "star", size: 44, className: "top-[22%] left-[12%] -rotate-12 text-[#a87ac1]" },
  { icon: "star", size: 17, className: "top-[31%] left-[7%] text-[#c899ce]" },
  { icon: "heart", size: 34, className: "right-[8%] bottom-[27%] rotate-12 text-[#c287bb]" },
  { icon: "star", size: 21, className: "right-[13%] bottom-[35%] text-[#a683c5]" },
] as const;
