import { Button } from "@/components/ui/Button/Button";
import { Icon } from "@/components/ui/Icon/Icon";
import type { TimerController } from "@/hooks/useTimer";
import { isUntouched } from "@/lib/timer";
import type { Preferences } from "@/lib/types";
import "./TimerControls.css";

type TimerControlsProps = { controller: TimerController; prefs: Preferences };

export function TimerControls({ controller, prefs }: TimerControlsProps) {
  const { timer } = controller;
  const running = timer.end !== null;

  return (
    <div className="timer-controls">
      <Button
        icon
        className="timer-controls__side"
        aria-label="Reset current timer"
        title="Reset current timer"
        onClick={controller.reset}
      >
        <Icon name="reset" size={18} />
      </Button>
      <Button variant="solid" className="timer-controls__main" onClick={controller.toggle}>
        <Icon name={running ? "pause" : "play"} size={17} />
        {running ? "Pause" : isUntouched(timer, prefs) ? "Start" : "Resume"}
      </Button>
      <Button
        icon
        className="timer-controls__side"
        aria-label="Skip to next phase"
        title="Skip to next phase"
        onClick={controller.skip}
      >
        <Icon name="skip" size={17} />
      </Button>
    </div>
  );
}
