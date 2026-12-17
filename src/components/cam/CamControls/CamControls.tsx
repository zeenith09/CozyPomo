import { useRef } from "react";
import { Icon } from "@/components/ui/Icon/Icon";
import type { CamGallery } from "@/hooks/useCamGallery";
import "./CamControls.css";

/** Previous / next, remove-custom-art and add-art buttons that sit over the cam scene. */
export function CamControls({ gallery }: { gallery: CamGallery }) {
  const fileInput = useRef<HTMLInputElement>(null);

  return (
    <div className="cam-controls">
      <div role="group" aria-label="Switch cams" className="cam-controls__group">
        {(["left", "right"] as const).map((direction) => {
          const label = direction === "left" ? "Previous cam" : "Next cam";
          return (
            <button
              key={direction}
              type="button"
              className="cam-button"
              aria-label={label}
              title={label}
              onClick={() => gallery.step(direction === "left" ? -1 : 1)}
            >
              <span className="cam-button__face cam-button__face--square">
                <Icon name={direction} size={15} />
              </span>
            </button>
          );
        })}
      </div>
      <div className="cam-controls__group">
        {gallery.selected && (
          <button
            type="button"
            className="cam-button"
            title="Remove this custom cam"
            onClick={gallery.removeSelected}
          >
            <span className="cam-button__face">✕ Remove</span>
          </button>
        )}
        <button
          type="button"
          className="cam-button"
          title="Choose images or paste from your clipboard"
          onClick={() => fileInput.current?.click()}
        >
          <span className="cam-button__face">
            <Icon name="image" size={14} /> Add art
          </span>
        </button>
      </div>
      <input
        ref={fileInput}
        type="file"
        accept="image/*"
        multiple
        hidden
        onChange={(event) => {
          gallery.addFiles(Array.from(event.target.files ?? []));
          event.target.value = "";
        }}
      />
    </div>
  );
}
