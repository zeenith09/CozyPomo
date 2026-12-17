import { useRef, useState } from "react";
import { CardFooter } from "../CardFooter/CardFooter";
import { CardHeader } from "../CardHeader/CardHeader";
import { CamViewer } from "@/components/cam/CamViewer/CamViewer";
import { SettingsDialog } from "@/components/settings/SettingsDialog/SettingsDialog";
import { ModeTabs } from "@/components/timer/ModeTabs/ModeTabs";
import { TimerControls } from "@/components/timer/TimerControls/TimerControls";
import { TimerDisplay } from "@/components/timer/TimerDisplay/TimerDisplay";
import type { CamGallery } from "@/hooks/useCamGallery";
import { usePasteImages } from "@/hooks/usePasteImages";
import type { TimerController } from "@/hooks/useTimer";
import { cx } from "@/lib/cx";
import { PHASES } from "@/lib/constants";
import type { DesktopApi, Preferences } from "@/lib/types";
import "./StudyBuddyCard.css";

export type StudyBuddyCardProps = {
  prefs: Preferences;
  controller: TimerController;
  gallery: CamGallery;
  onSave: (prefs: Preferences) => void;
  /** Present only inside the Electron window; adds window controls and makes the card draggable. */
  desktop?: DesktopApi;
};

export function StudyBuddyCard({
  prefs,
  controller,
  gallery,
  onSave,
  desktop,
}: StudyBuddyCardProps) {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const root = useRef<HTMLElement>(null);
  usePasteImages(root, gallery.addFiles);
  const { hint } = PHASES.find(({ id }) => id === controller.timer.phase)!;

  return (
    <section
      ref={root}
      aria-label="Study buddy Pomodoro timer"
      className={cx("card", desktop && "card--draggable")}
    >
      <CardHeader desktop={desktop} />
      <div className="card__body">
        <CamViewer gallery={gallery} theme={prefs.theme} />
        <ModeTabs phase={controller.timer.phase} onSelect={controller.selectPhase} />
        <TimerDisplay timer={controller.timer} prefs={prefs} />
        <TimerControls controller={controller} prefs={prefs} />
      </div>
      <CardFooter hint={hint} onOpenSettings={() => setSettingsOpen(true)} />
      {settingsOpen && (
        <SettingsDialog
          prefs={prefs}
          hasArt={gallery.art.length > 0}
          onClearArt={gallery.clear}
          onClose={() => setSettingsOpen(false)}
          onSave={(value) => {
            onSave(value);
            setSettingsOpen(false);
          }}
        />
      )}
    </section>
  );
}
