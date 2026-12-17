import { useFrameIndex } from "@/hooks/useFrameIndex";
import { CAM_SCENE, CAM_SLOT } from "@/lib/constants";
import { STILL_SEQUENCE } from "@/lib/frames";
import type { Art, Cam } from "@/lib/types";
import "./CamScene.css";

const percent = (value: number, total: number) => `${(value / total) * 100}%`;

const SLOT_STYLE = {
  left: percent(CAM_SLOT.x, CAM_SCENE.width),
  top: percent(CAM_SLOT.y, CAM_SCENE.height),
  width: percent(CAM_SLOT.width, CAM_SCENE.width),
  height: percent(CAM_SLOT.height, CAM_SCENE.height),
};

type CamSceneProps = {
  cam: Cam;
  /** User art shown in place of the cam's own character, on the cam's background. */
  art?: Art;
  onArtError?: () => void;
};

export function CamScene({ cam, art, onArtError }: CamSceneProps) {
  // Custom art is a single still image; the cam's own character plays its frame sequence.
  const frames = art ? [art.url] : cam.frames;
  const frameIndex = useFrameIndex(art ? STILL_SEQUENCE : cam.sequence);
  return (
    <div className="cam-scene" role="img" aria-label={art?.name ?? cam.description}>
      <img className="cam-scene__background" src={cam.background} alt="" draggable={false} />
      <img
        className="cam-scene__art"
        style={SLOT_STYLE}
        src={frames[frameIndex]}
        alt=""
        draggable={false}
        onError={art ? onArtError : undefined}
      />
    </div>
  );
}
