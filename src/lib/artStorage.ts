import { CUSTOM_ART_NAME } from "@/lib/constants";
import type { Art, DesktopApi } from "@/lib/types";

/** Where added art lives. Each method resolves to the complete, updated list of art. */
export type ArtStorage = {
  list(): Promise<Art[]>;
  add(files: File[]): Promise<Art[]>;
  remove(art: Art): Promise<Art[]>;
  clear(): Promise<void>;
};

/** Desktop app: image files saved in the user-data folder. */
function diskArtStorage(api: DesktopApi["art"]): ArtStorage {
  return {
    list: () => api.list(),
    async add(files) {
      for (const file of files) {
        await api.save(file.name || CUSTOM_ART_NAME, await file.arrayBuffer());
      }
      return api.list();
    },
    async remove(art) {
      await api.remove(art.id);
      return api.list();
    },
    clear: () => api.clear(),
  };
}

/** Browser: object URLs that last only for this page session. */
function memoryArtStorage(): ArtStorage {
  let items: Art[] = [];
  return {
    async list() {
      return items;
    },
    async add(files) {
      const added = files.map((file) => {
        const url = URL.createObjectURL(file);
        return { id: url, url, name: file.name || CUSTOM_ART_NAME };
      });
      items = [...items, ...added];
      return items;
    },
    async remove(art) {
      URL.revokeObjectURL(art.url);
      items = items.filter((item) => item.id !== art.id);
      return items;
    },
    async clear() {
      items.forEach((item) => URL.revokeObjectURL(item.url));
      items = [];
    },
  };
}

export function createArtStorage(): ArtStorage {
  const desktop = (window as Window & { desktop?: DesktopApi }).desktop;
  return desktop ? diskArtStorage(desktop.art) : memoryArtStorage();
}
