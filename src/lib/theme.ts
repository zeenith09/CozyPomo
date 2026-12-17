import type { CSSProperties } from "react";
import { PALETTES } from "./palettes";
import type { Preferences } from "./types";

/** Turns the chosen theme into the CSS variables (--page, --paper, ...) the stylesheets read. */
export function themeStyle({ theme, dark }: Pick<Preferences, "theme" | "dark">): CSSProperties {
  const colors = PALETTES[theme][dark ? "dark" : "light"];
  return Object.fromEntries(
    Object.entries(colors).map(([name, value]) => [`--${name}`, value]),
  ) as CSSProperties;
}
