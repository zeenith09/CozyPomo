import type { DesktopApi } from "@/lib/types";
import { DESKTOP_RESIZE_STEP } from "@/lib/constants";
import "./WindowControls.css";

/** Shrink / grow / close buttons for the frameless desktop window. */
export function WindowControls({ api }: { api: DesktopApi }) {
  const controls = [
    { label: "Smaller", glyph: "−", run: () => api.resize(-DESKTOP_RESIZE_STEP) },
    { label: "Larger", glyph: "+", run: () => api.resize(DESKTOP_RESIZE_STEP) },
    { label: "Close", glyph: "✕", run: () => api.close() },
  ];

  return (
    <span className="window-controls">
      {controls.map(({ label, glyph, run }) => (
        <button
          key={label}
          type="button"
          aria-label={label}
          title={label}
          onClick={run}
          className="window-controls__button"
        >
          {glyph}
        </button>
      ))}
    </span>
  );
}
