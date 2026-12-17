import { DesktopShell } from "@/components/layout/DesktopShell/DesktopShell";
import { StudyBuddyCard } from "@/components/layout/StudyBuddyCard/StudyBuddyCard";
import { WebPage } from "@/components/layout/WebPage/WebPage";
import { useCamGallery } from "@/hooks/useCamGallery";
import { useDesktopShell } from "@/hooks/useDesktopShell";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { useFloatingWindow } from "@/hooks/useFloatingWindow";
import { usePreferences } from "@/hooks/usePreferences";
import { useTimer } from "@/hooks/useTimer";
import { timingChanged } from "@/lib/preferences";
import { themeStyle } from "@/lib/theme";
import type { Preferences } from "@/lib/types";

export default function App() {
  const { prefs, savePreferences } = usePreferences();
  const controller = useTimer(prefs);
  const gallery = useCamGallery();
  const desktop = useDesktopShell();
  const floatingWindow = useFloatingWindow();
  useDocumentTitle(controller.timer);

  const style = themeStyle(prefs);

  function save(value: Preferences) {
    if (timingChanged(prefs, value)) controller.restart(value);
    savePreferences(value);
  }

  if (desktop.isDesktop) {
    return (
      <DesktopShell style={style} zoom={desktop.zoom}>
        <StudyBuddyCard
          prefs={prefs}
          controller={controller}
          gallery={gallery}
          onSave={save}
          desktop={desktop.api}
        />
      </DesktopShell>
    );
  }

  return (
    <WebPage
      style={style}
      card={
        <StudyBuddyCard prefs={prefs} controller={controller} gallery={gallery} onSave={save} />
      }
      floating={floatingWindow.floating}
      floatingBusy={floatingWindow.opening}
      notice={floatingWindow.notice}
      onToggleFloating={floatingWindow.toggle}
    />
  );
}
