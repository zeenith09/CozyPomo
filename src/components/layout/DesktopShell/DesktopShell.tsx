import type { CSSProperties, ReactNode } from "react";
import "./DesktopShell.css";

type DesktopShellProps = { style: CSSProperties; zoom: number; children: ReactNode };

/** Transparent canvas for the Electron window; `zoom` scales the card with the window size. */
export function DesktopShell({ style, zoom, children }: DesktopShellProps) {
  return (
    <div style={{ ...style, zoom }} className="desktop-shell">
      {children}
    </div>
  );
}
