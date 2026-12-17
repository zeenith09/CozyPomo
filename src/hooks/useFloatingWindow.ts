import { useEffect, useRef, useState } from "react";
import { FLOAT_BUTTON_ID, FLOAT_POPUP_FEATURES, FLOAT_WINDOW, NOTICES } from "@/lib/constants";

type PipWindow = Window & {
  documentPictureInPicture?: {
    requestWindow: (options: { width: number; height: number }) => Promise<Window>;
  };
};

/** Copies the app's stylesheets into the pop-out so it looks identical. */
function prepareWindow(companion: Window) {
  const doc = companion.document;
  doc.title = "Study Buddy";
  doc.documentElement.lang = "en";
  const viewport = doc.createElement("meta");
  viewport.name = "viewport";
  viewport.content = "width=device-width, initial-scale=1";
  doc.head.append(viewport);
  document.querySelectorAll('style, link[rel="stylesheet"]').forEach((sheet) => {
    const clone = doc.importNode(sheet, true);
    if (sheet instanceof HTMLLinkElement) clone.setAttribute("href", sheet.href);
    doc.head.append(clone);
  });
}

/** Browser-only pop-out (Document Picture-in-Picture, falling back to a popup window). */
export function useFloatingWindow() {
  const [floating, setFloating] = useState<Window | null>(null);
  const [opening, setOpening] = useState(false);
  const [notice, setNotice] = useState("");
  const floatingRef = useRef<Window | null>(null);

  useEffect(() => () => floatingRef.current?.close(), []);

  async function open() {
    setOpening(true);
    setNotice("");
    const api = (window as PipWindow).documentPictureInPicture;
    let companion: Window | null = null;
    let pinned = false;
    try {
      if (api) {
        try {
          companion = await api.requestWindow(FLOAT_WINDOW);
          pinned = true;
        } catch {
          /* Try a regular popup. */
        }
      }
      companion ??= window.open("", "_blank", FLOAT_POPUP_FEATURES);
      if (!companion) {
        setNotice(NOTICES.popupBlocked);
        return;
      }
      prepareWindow(companion);
      floatingRef.current = companion;
      companion.addEventListener(
        "pagehide",
        () => {
          floatingRef.current = null;
          setFloating(null);
          setNotice("");
          window.requestAnimationFrame(() => document.getElementById(FLOAT_BUTTON_ID)?.focus());
        },
        { once: true },
      );
      setFloating(companion);
      if (!pinned) setNotice(NOTICES.popupOpened);
    } catch {
      companion?.close();
      setNotice(NOTICES.openFailed);
    } finally {
      setOpening(false);
    }
  }

  return {
    floating,
    opening,
    notice,
    toggle: () => (floating ? floating.close() : open()),
  };
}
