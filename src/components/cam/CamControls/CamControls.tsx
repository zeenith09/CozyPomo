import { useRef } from "react";
import { CamArtMenu } from "../CamArtMenu/CamArtMenu";
import { Icon } from "@/components/ui/Icon/Icon";
import type { CamGallery } from "@/hooks/useCamGallery";
import "./CamControls.css";

/** Previous / next cam buttons plus the art controls that sit over the cam scene. */
export function CamControls({ gallery }: { gallery: CamGallery }) {
  const fileInput = useRef<HTMLInputElement>(null);
  const openFilePicker = () => fileInput.current?.click();

  return (
    <div className="cam-controls">
      <div role="group" aria-label="Switch cams" className="cam-controls__group cam-controls__nav">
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
        {gallery.selected ? (
          <CamArtMenu onAddArt={openFilePicker} onRemoveArt={gallery.removeSelected} />
        ) : (
          <button
            type="button"
            className="cam-button"
            title="Choose images or paste from your clipboard"
            onClick={openFilePicker}
          >
            <span className="cam-button__face">
              <Icon name="image" size={14} /> Add art
            </span>
          </button>
        )}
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
