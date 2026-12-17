import { useEffect, useState } from "react";
import { CAMS } from "@/lib/cams";
import { createArtStorage } from "@/lib/artStorage";
import type { Art } from "@/lib/types";

export type CamGallery = {
  art: Art[];
  index: number;
  count: number;
  /** The custom art being shown, if the current slide is one. */
  selected: Art | undefined;
  /** Position of `selected` within the custom art list. */
  selectedArtIndex: number;
  setIndex: (index: number) => void;
  step: (direction: 1 | -1) => void;
  addFiles: (files: File[]) => Promise<void>;
  removeSelected: () => Promise<void>;
  clear: () => Promise<void>;
};

const isImage = (file: File) => file.type.startsWith("image/");

/** Built-in cams followed by user-added art, which is saved through the active art storage. */
export function useCamGallery(): CamGallery {
  const [storage] = useState(createArtStorage);
  const [art, setArt] = useState<Art[]>([]);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    storage.list().then(setArt);
  }, [storage]);

  const count = CAMS.length + art.length;
  const selectedArtIndex = index - CAMS.length;

  return {
    art,
    index,
    count,
    selected: art[selectedArtIndex],
    selectedArtIndex,
    setIndex,
    step: (direction) => setIndex((index + direction + count) % count),
    addFiles: async (files) => {
      const images = files.filter(isImage);
      if (!images.length) return;
      const next = await storage.add(images);
      setArt(next);
      setIndex(CAMS.length + next.length - images.length);
    },
    removeSelected: async () => {
      const target = art[selectedArtIndex];
      if (!target) return;
      setArt(await storage.remove(target));
      setIndex(selectedArtIndex > 0 ? index - 1 : CAMS.length - 1);
    },
    clear: async () => {
      await storage.clear();
      setArt([]);
      setIndex(0);
    },
  };
}
