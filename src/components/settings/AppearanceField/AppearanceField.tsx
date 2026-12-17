import { Fieldset } from "../Fieldset/Fieldset";
import { Button } from "@/components/ui/Button/Button";
import { Icon } from "@/components/ui/Icon/Icon";
import type { Preferences } from "@/lib/types";
import "./AppearanceField.css";

type FieldProps = { draft: Preferences; onChange: (draft: Preferences) => void };

export function AppearanceField({ draft, onChange }: FieldProps) {
  return (
    <Fieldset legend="Appearance">
      <div className="settings__grid settings__grid--appearance">
        {([false, true] as const).map((dark) => (
          <Button
            key={String(dark)}
            choice
            aria-pressed={dark === draft.dark}
            onClick={() => onChange({ ...draft, dark })}
          >
            <Icon name={dark ? "moon" : "sun"} size={17} />
            {dark ? "Dark" : "Light"}
          </Button>
        ))}
      </div>
    </Fieldset>
  );
}
