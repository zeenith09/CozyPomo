import { useEffect, useState } from "react";
import { TIMER_TICK_MS } from "@/lib/constants";
import {
  freshTimer,
  nextTimer,
  selectPhase as selectTimerPhase,
  tickTimer,
  togglePause,
} from "@/lib/timer";
import type { Phase, Preferences, Timer } from "@/lib/types";

export type TimerController = {
  timer: Timer;
  toggle: () => void;
  reset: () => void;
  skip: () => void;
  selectPhase: (phase: Phase) => void;
  restart: (prefs: Preferences) => void;
};

/** Pomodoro state machine. Keeps time from the wall clock so it stays accurate in background tabs. */
export function useTimer(prefs: Preferences): TimerController {
  const [timer, setTimer] = useState(() => freshTimer(prefs));

  useEffect(() => {
    if (timer.end === null) return;
    const tick = () => setTimer((current) => tickTimer(current, prefs));
    const interval = window.setInterval(tick, TIMER_TICK_MS);
    document.addEventListener("visibilitychange", tick);
    return () => {
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", tick);
    };
  }, [timer.end, prefs]);

  return {
    timer,
    toggle: () => setTimer((current) => togglePause(current, prefs)),
    reset: () => setTimer((current) => freshTimer(prefs, current.phase, current.complete)),
    skip: () => setTimer((current) => nextTimer(current, prefs, false)),
    selectPhase: (phase) => setTimer((current) => selectTimerPhase(current, prefs, phase)),
    restart: (value) => setTimer(freshTimer(value)),
  };
}
