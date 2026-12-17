import { useState } from "react";
import { loadPreferences, storePreferences } from "@/lib/preferences";
import type { Preferences } from "@/lib/types";

export function usePreferences() {
  const [prefs, setPrefs] = useState(loadPreferences);

  function savePreferences(value: Preferences) {
    setPrefs(value);
    storePreferences(value);
  }

  return { prefs, savePreferences };
}
