import { useEffect } from "react";
import { DOCUMENT_TITLE } from "@/lib/constants";
import { formatShortClock } from "@/lib/timer";
import type { Timer } from "@/lib/types";

/** Shows the countdown in the tab / window title while the timer runs. */
export function useDocumentTitle({ left, end }: Timer) {
  useEffect(() => {
    document.title = end ? `${formatShortClock(left)} · Study Buddy` : DOCUMENT_TITLE;
  }, [left, end]);
}
