import { assetUrl } from "./assets";
import type { Cam, Theme } from "./types";

// Each cam owns a folder in public/cams/<id>/ with a background and a sprite.
// To swap in real art, replace those files (or point to different file names here).
function defineCam(
  cam: Omit<Cam, "background" | "sprite"> & { background?: string; sprite?: string },
): Cam {
  return {
    ...cam,
    background: assetUrl(`cams/${cam.id}/${cam.background ?? "background.svg"}`),
    sprite: assetUrl(`cams/${cam.id}/${cam.sprite ?? "sprite.svg"}`),
  };
}

export const CAMS: readonly Cam[] = [
  defineCam({
    id: "bunny",
    label: "Bunny Cam",
    description: "A white pixel bunny reading a pink book among lavender clouds",
    theme: "purple",
  }),
  defineCam({
    id: "chick",
    label: "Chick Cam",
    description:
      "A butter-yellow pixel chick with rosy cheeks and a tiny flower beneath a blue sky",
    theme: "blue",
  }),
  defineCam({
    id: "bow",
    label: "Bow Cam",
    description: "A big pink pixel ribbon bow floating in a blush-pink sky",
    theme: "pink",
  }),
  defineCam({
    id: "berry",
    label: "Berry Cam",
    description: "A rosy pixel strawberry with mint-green leaves in a pastel garden",
    theme: "green",
  }),
];

/** The cam whose background matches a palette; custom art is shown on top of it. */
export function camForTheme(theme: Theme): Cam {
  return CAMS.find((cam) => cam.theme === theme) ?? CAMS[0];
}
