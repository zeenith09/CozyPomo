import { Fieldset } from "../Fieldset/Fieldset";
import { Button } from "@/components/ui/Button/Button";
import { PALETTES } from "@/lib/palettes";
import { THEMES } from "@/lib/constants";
import type { Preferences } from "@/lib/types";
import "./PaletteField.css";

type FieldProps = { draft: Preferences; onChange: (draft: Preferences) => void };

export function PaletteField({ draft, onChange }: FieldProps) {
  return (
    <Fieldset legend="Pastel palette">
      <div className="settings__grid settings__grid--palette">
        {THEMES.map((theme) => (
          <Button
            key={theme}
            choice
            className="settings__swatch-button"
            aria-pressed={theme === draft.theme}
            onClick={() => onChange({ ...draft, theme })}
          >
            <span
              className="settings__swatch"
              style={{ background: PALETTES[theme].light.accent }}
            />
            {theme}
          </Button>
        ))}
      </div>
    </Fieldset>
  );
}
