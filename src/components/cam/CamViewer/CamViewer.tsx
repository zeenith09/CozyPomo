import { useState } from "react";
import { CamControls } from "../CamControls/CamControls";
import { CamScene } from "../CamScene/CamScene";
import type { CamGallery } from "@/hooks/useCamGallery";
import { CAMS, camForTheme } from "@/lib/cams";
import type { Theme } from "@/lib/types";
import "./CamViewer.css";

type CamViewerProps = { gallery: CamGallery; theme: Theme };

export function CamViewer({ gallery, theme }: CamViewerProps) {
  const [failedUrl, setFailedUrl] = useState("");
  const { selected } = gallery;
  // Custom art borrows the background of the cam that matches the current palette.
  const cam = selected ? camForTheme(theme) : (CAMS[gallery.index] ?? CAMS[0]);
  const artFailed = !!selected && selected.url === failedUrl;
  const label = !selected
    ? cam.label
    : artFailed
      ? "Art unavailable"
      : `Custom Cam ${gallery.selectedArtIndex + 1}`;

  return (
    <div className="cam-viewer">
      <CamScene
        key={cam.id}
        cam={cam}
        art={selected && !artFailed ? selected : undefined}
        onArtError={() => selected && setFailedUrl(selected.url)}
      />
      <div className="cam-viewer__badges">
        <span role="status" className="cam-viewer__badge cam-viewer__badge--label">
          {label}
        </span>
        <span aria-hidden="true" className="cam-viewer__badge">
          {gallery.index + 1} / {gallery.count}
        </span>
      </div>
      <CamControls gallery={gallery} />
    </div>
  );
}
