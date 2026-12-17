import { Fieldset } from "../Fieldset/Fieldset";
import { TIMING_FIELDS, TIMING_LIMITS } from "@/lib/constants";
import type { Preferences } from "@/lib/types";
import "./PomodoroFields.css";

type FieldProps = { draft: Preferences; onChange: (draft: Preferences) => void };

export function PomodoroFields({ draft, onChange }: FieldProps) {
  return (
    <Fieldset legend="Pomodoro">
      <div className="settings__grid settings__grid--two">
        {TIMING_FIELDS.map(({ id, label }) => (
          <label key={id} className="settings__field">
            {label}
            <input
              required
              type="number"
              min={TIMING_LIMITS[id].min}
              max={TIMING_LIMITS[id].max}
              step={1}
              value={draft[id] || ""}
              onChange={(event) => onChange({ ...draft, [id]: Number(event.target.value) })}
              className="settings__input"
            />
          </label>
        ))}
      </div>
      <p className="settings__note">
        A long break replaces the short break after the last focus session. Changing timer values
        restarts the set.
      </p>
    </Fieldset>
  );
}
