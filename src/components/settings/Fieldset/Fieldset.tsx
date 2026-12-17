import type { ReactNode } from "react";
import "./Fieldset.css";

export function Fieldset({ legend, children }: { legend: string; children: ReactNode }) {
  return (
    <fieldset>
      <legend className="settings__legend">{legend}</legend>
      {children}
    </fieldset>
  );
}
