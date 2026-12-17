import { DEFAULT_PREFERENCES, STORAGE_KEY, THEMES, TIMING_KEYS, TIMING_LIMITS } from "./constants";
import type { Preferences, TimingKey } from "./types";

function validTiming(key: TimingKey, value: unknown): number {
  const { min, max } = TIMING_LIMITS[key];
  return Number.isInteger(value) && (value as number) >= min && (value as number) <= max
    ? (value as number)
    : DEFAULT_PREFERENCES[key];
}

export function loadPreferences(): Preferences {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}");
    const timings = Object.fromEntries(
      TIMING_KEYS.map((key) => [key, validTiming(key, saved[key])]),
    ) as Record<TimingKey, number>;
    return {
      ...DEFAULT_PREFERENCES,
      ...timings,
      theme: THEMES.includes(saved.theme) ? saved.theme : DEFAULT_PREFERENCES.theme,
      dark: saved.dark === true,
    };
  } catch {
    return DEFAULT_PREFERENCES;
  }
}

export function storePreferences(prefs: Preferences): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    /* Settings still work for this session. */
  }
}

/** True when a change affects the timer itself rather than just the look. */
export function timingChanged(a: Preferences, b: Preferences): boolean {
  return TIMING_KEYS.some((key) => a[key] !== b[key]);
}
