import { useEffect, useState } from "react";
import { useDocumentVisible } from "@/hooks/useDocumentVisible";
import type { FrameStep } from "@/lib/types";

/**
 * Plays a sequence of frame steps, holding each for its own duration, and returns the current frame index.
 * Playback stops while the page is hidden and restarts from the first frame when it is shown again.
 */
export function useFrameIndex(sequence: readonly FrameStep[]) {
  const visible = useDocumentVisible();
  const [step, setStep] = useState(0);
  const length = sequence.length;
  const current = sequence[step % length];

  useEffect(() => {
    if (!visible) setStep(0);
  }, [visible]);

  useEffect(() => {
    if (!visible || length <= 1 || !current) return;
    const id = window.setTimeout(() => setStep((s) => (s + 1) % length), current.ms);
    return () => window.clearTimeout(id);
  }, [visible, step, length, current]);

  return visible ? (current?.frame ?? 0) : 0;
}
