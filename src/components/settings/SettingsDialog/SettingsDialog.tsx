import { useEffect, useRef, useState, type FormEvent } from "react";
import { AppearanceField } from "../AppearanceField/AppearanceField";
import { PaletteField } from "../PaletteField/PaletteField";
import { PomodoroFields } from "../PomodoroFields/PomodoroFields";
import { Button } from "@/components/ui/Button/Button";
import { Icon } from "@/components/ui/Icon/Icon";
import type { Preferences } from "@/lib/types";
import "./SettingsDialog.css";

type SettingsDialogProps = {
  prefs: Preferences;
  hasArt: boolean;
  onSave: (value: Preferences) => void;
  onClearArt: () => void;
  onClose: () => void;
};

export function SettingsDialog({
  prefs,
  hasArt,
  onSave,
  onClearArt,
  onClose,
}: SettingsDialogProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [draft, setDraft] = useState(prefs);

  useEffect(() => {
    dialog.current?.showModal();
  }, []);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    dialog.current?.close();
    onSave(draft);
  }

  return (
    <dialog
      ref={dialog}
      aria-labelledby="settings-title"
      className="settings"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialog.current) dialog.current?.close();
      }}
    >
      <form onSubmit={submit}>
        <header className="settings__header">
          <h2 id="settings-title" className="settings__title">
            Settings
          </h2>
          <Button
            icon
            aria-label="Close settings"
            className="settings__close"
            onClick={() => dialog.current?.close()}
          >
            <Icon name="close" />
          </Button>
        </header>
        <div className="settings__body">
          <PomodoroFields draft={draft} onChange={setDraft} />
          <PaletteField draft={draft} onChange={setDraft} />
          <AppearanceField draft={draft} onChange={setDraft} />
          {hasArt && <Button onClick={onClearArt}>Remove added art</Button>}
          <Button type="submit" variant="solid" className="settings__save">
            Save settings
          </Button>
        </div>
      </form>
    </dialog>
  );
}
