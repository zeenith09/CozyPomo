import { useEffect, useState } from "react";
import { DESKTOP_BASE_WIDTH, DESKTOP_HASH } from "@/lib/constants";
import type { DesktopApi } from "@/lib/types";

/** Detects the Electron shell and keeps the UI scaled to the (resizable) window width. */
export function useDesktopShell() {
  const isDesktop = window.location.hash === DESKTOP_HASH;
  const api = isDesktop ? (window as Window & { desktop?: DesktopApi }).desktop : undefined;
  const [zoom, setZoom] = useState(() => window.innerWidth / DESKTOP_BASE_WIDTH);

  useEffect(() => {
    if (!isDesktop) return;
    document.documentElement.classList.add("desktop");
    const fit = () => setZoom(window.innerWidth / DESKTOP_BASE_WIDTH);
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, [isDesktop]);

  return { isDesktop, api, zoom };
}
