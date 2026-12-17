import { PHASES } from "@/lib/constants";
import type { Phase } from "@/lib/types";
import "./ModeTabs.css";

export function ModeTabs({ phase, onSelect }: { phase: Phase; onSelect: (phase: Phase) => void }) {
  return (
    <div role="group" aria-label="Timer mode" className="mode-tabs">
      {PHASES.map(({ id, label }) => (
        <button
          key={id}
          type="button"
          aria-pressed={phase === id}
          onClick={() => onSelect(id)}
          className="mode-tabs__tab"
        >
          {label}
        </button>
      ))}
    </div>
  );
}
