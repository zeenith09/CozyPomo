import { CycleDots } from "../CycleDots/CycleDots";
import { Icon } from "@/components/ui/Icon/Icon";
import { PHASES } from "@/lib/constants";
import { currentRound, describeRemaining, formatClock } from "@/lib/timer";
import type { Preferences, Timer } from "@/lib/types";
import "./TimerDisplay.css";

export function TimerDisplay({ timer, prefs }: { timer: Timer; prefs: Preferences }) {
  const phase = PHASES.find(({ id }) => id === timer.phase)!;
  const round = currentRound(timer, prefs.rounds);

  return (
    <div className="timer-display">
      <div role="status" className="timer-display__phase">
        <Icon name="star" size={12} />
        {phase.label} time
        <Icon name="star" size={12} />
      </div>
      <div role="timer" aria-label={describeRemaining(timer.left)} className="timer-display__clock">
        {formatClock(timer.left)}
      </div>
      <div className="timer-display__cycle">
        <CycleDots rounds={prefs.rounds} complete={timer.complete} current={round} />
        Cycle {round} of {prefs.rounds}
      </div>
    </div>
  );
}
