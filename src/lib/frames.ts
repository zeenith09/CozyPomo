import type { FrameStep } from "./types";

/** Turns a frame play order into timed steps; frames not listed in `holdMs` use `intervalMs`. */
export function buildFrameSequence(
  order: readonly number[],
  holdMs: Readonly<Record<number, number>>,
  intervalMs: number,
): FrameStep[] {
  return order.map((frame) => ({ frame, ms: holdMs[frame] ?? intervalMs }));
}

/** A single frame that never advances, used when custom art replaces the animation. */
export const STILL_SEQUENCE: readonly FrameStep[] = [{ frame: 0, ms: 0 }];
