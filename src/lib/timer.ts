import type { Phase, Preferences, Timer } from "./types";

export function freshTimer(prefs: Preferences, phase: Phase = "focus", complete = 0): Timer {
  return { phase, complete, left: prefs[phase] * 60, end: null };
}

/** Moves to the phase after the current one; `auto` keeps the clock running. */
export function nextTimer(current: Timer, prefs: Preferences, auto: boolean): Timer {
  if (current.phase === "long") return freshTimer(prefs);
  const complete =
    current.phase === "focus" ? Math.min(current.complete + 1, prefs.rounds) : current.complete;
  const phase: Phase =
    current.phase === "short" ? "focus" : complete >= prefs.rounds ? "long" : "short";
  const upcoming = freshTimer(prefs, phase, complete);
  return { ...upcoming, end: auto ? Date.now() + upcoming.left * 1000 : null };
}

/** Recomputes `left` from the wall clock; finishes the phase when it reaches zero. */
export function tickTimer(current: Timer, prefs: Preferences): Timer {
  if (current.end === null) return current;
  const left = Math.max(0, Math.ceil((current.end - Date.now()) / 1000));
  if (left === 0) return nextTimer(current, prefs, true);
  return left === current.left ? current : { ...current, left };
}

export function togglePause(current: Timer, prefs: Preferences): Timer {
  const now = Date.now();
  if (current.end !== null) {
    const left = Math.ceil((current.end - now) / 1000);
    return left > 0 ? { ...current, left, end: null } : nextTimer(current, prefs, false);
  }
  return { ...current, end: now + current.left * 1000 };
}

export function selectPhase(current: Timer, prefs: Preferences, phase: Phase): Timer {
  if (phase === current.phase) return current;
  const complete = phase === "focus" && current.complete >= prefs.rounds ? 0 : current.complete;
  return freshTimer(prefs, phase, complete);
}

export function currentRound(timer: Timer, rounds: number): number {
  return Math.min(
    rounds,
    timer.phase === "focus" ? timer.complete + 1 : Math.max(1, timer.complete),
  );
}

export function isUntouched(timer: Timer, prefs: Preferences): boolean {
  return timer.left === prefs[timer.phase] * 60;
}

const two = (value: number) => String(value).padStart(2, "0");

export const formatClock = (seconds: number) =>
  `${two(Math.floor(seconds / 60))}:${two(seconds % 60)}`;
export const formatShortClock = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${two(seconds % 60)}`;
export const describeRemaining = (seconds: number) =>
  `${Math.floor(seconds / 60)} minutes, ${seconds % 60} seconds remaining`;
