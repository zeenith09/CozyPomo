import { assetUrl } from "./assets";
import { buildFrameSequence } from "./frames";
import type { Cam, Theme } from "./types";

// Each cam owns a folder in public/cams/<id>/ with a background and its frames.
// To swap in real art, replace those files (or point to different file names here).
type CamConfig = Omit<Cam, "background" | "frames" | "sequence"> & {
  background?: string;
  frames: string[];
  /** Frame indices in play order; defaults to each frame once, in order. */
  order?: number[];
  /** Per-frame hold time in ms, keyed by frame index. */
  holdMs?: Record<number, number>;
  /** Hold time in ms for frames not listed in `holdMs`. */
  frameIntervalMs: number;
};

function defineCam({
  background = "background.svg",
  frames,
  order = frames.map((_, index) => index),
  holdMs = {},
  frameIntervalMs,
  ...cam
}: CamConfig): Cam {
  return {
    ...cam,
    background: assetUrl(`cams/${cam.id}/${background}`),
    frames: frames.map((file) => assetUrl(`cams/${cam.id}/${file}`)),
    sequence: buildFrameSequence(order, holdMs, frameIntervalMs),
  };
}

export const CAMS: readonly Cam[] = [
  defineCam({
    id: "bunny",
    label: "Bunny Cam",
    description: "A white pixel bunny reading a pink book among lavender clouds",
    theme: "purple",
    frames: [
      "bunny1.png",
      "bunny2.png",
      "bunny3.png",
      "bunny4.png",
      "bunny5.png",
      "bunny6.png",
      "bunny0.png",
    ],
    order: [6, 0, 1, 0, 2, 3, 4, 3, 4, 3, 4, 5, 0, 1, 0, 1],
    frameIntervalMs: 650,
    holdMs: { 6: 5000, 2: 1500, 3: 1500 },
  }),
  defineCam({
    id: "chick",
    label: "Chick Cam",
    description:
      "A butter-yellow pixel chick with rosy cheeks and a tiny flower beneath a blue sky",
    theme: "blue",
    frames: ["chick1.png", "chick2.png", "chick3.png"],
    // Play 1 → 2 most of the time, with 3 slipping in now and then.
    order: [0, 1, 0, 1, 0, 1, 0, 2, 0, 1],
    frameIntervalMs: 300,
    holdMs: { 2: 5000 },
  }),
  defineCam({
    id: "bow",
    label: "Bow Cam",
    description: "A big pink pixel ribbon bow floating in a blush-pink sky",
    theme: "pink",
    frames: ["bow1.png", "bow2.png", "bow3.png"],
    order: [0, 1, 2, 1, 2, 1, 2, 0, 1, 2, 1, 2],
    frameIntervalMs: 300,
    holdMs: { 0: 5000 },
  }),
  defineCam({
    id: "berry",
    label: "Berry Cam",
    description: "A rosy pixel strawberry with mint-green leaves in a pastel garden",
    theme: "green",
    frames: ["strawberry.png", "blueberries.png", "blackberry.png", "watermelon.png"],
    order: [0, 1, 2, 3],
    frameIntervalMs: 5000,
  }),
];

/** The cam whose background matches a palette; custom art is shown on top of it. */
export function camForTheme(theme: Theme): Cam {
  return CAMS.find((cam) => cam.theme === theme) ?? CAMS[0];
}
