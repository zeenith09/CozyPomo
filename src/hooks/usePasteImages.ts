import { useEffect, type RefObject } from "react";

/** Calls `onFiles` with any images pasted into the element's document (works in pop-out windows too). */
export function usePasteImages(
  root: RefObject<HTMLElement | null>,
  onFiles: (files: File[]) => void,
) {
  useEffect(() => {
    const doc = root.current?.ownerDocument;
    function paste(event: ClipboardEvent) {
      const files = Array.from(event.clipboardData?.files ?? []).filter((file) =>
        file.type.startsWith("image/"),
      );
      if (!files.length) return;
      event.preventDefault();
      onFiles(files);
    }
    doc?.addEventListener("paste", paste);
    return () => doc?.removeEventListener("paste", paste);
  }, [root, onFiles]);
}
