import { useEffect, useRef, useState } from "react";
import "./CamArtMenu.css";

type CamArtMenuProps = { onAddArt: () => void; onRemoveArt: () => void };

/** A "..." button that opens a small menu for the custom art currently shown. */
export function CamArtMenu({ onAddArt, onRemoveArt }: CamArtMenuProps) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (event: Event) => {
      if (event instanceof KeyboardEvent && event.key !== "Escape") return;
      if (event instanceof PointerEvent && root.current?.contains(event.target as Node)) return;
      setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  return (
    <div ref={root} className="cam-art-menu">
      {open && (
        <div role="menu" className="cam-art-menu__list">
          <button
            type="button"
            role="menuitem"
            className="cam-art-menu__item"
            onClick={() => {
              setOpen(false);
              onRemoveArt();
            }}
          >
            Remove this art
          </button>
          <button
            type="button"
            role="menuitem"
            className="cam-art-menu__item"
            onClick={() => {
              setOpen(false);
              onAddArt();
            }}
          >
            Add another art
          </button>
        </div>
      )}
      <button
        type="button"
        className="cam-button"
        aria-label="Art options"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <span className="cam-button__face cam-button__face--square">
          <span className="cam-art-menu__dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </span>
      </button>
    </div>
  );
}
