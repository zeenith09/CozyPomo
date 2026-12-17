/** Absolute URL for a file in public/, valid in the dev server, the Electron build and pop-up windows. */
export function assetUrl(path: string): string {
  return new URL(`${import.meta.env.BASE_URL}${path}`, document.baseURI).href;
}
