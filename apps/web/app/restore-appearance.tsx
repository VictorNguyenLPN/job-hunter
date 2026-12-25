"use client";

import { useEffect } from "react";
import { applyWorkspaceAppearance } from "@/lib/workspace-appearance";
import {
  applyTheme,
  appearanceStorageKey,
  darkModeQuery,
  loadAppearance,
} from "../../../assets/brand/appearance";

export function RestoreAppearance() {
  useEffect(() => {
    const root = document.documentElement;
    // Catch changes from another tab made between the inline script and hydration.
    applyWorkspaceAppearance(loadAppearance());

    const scheme = window.matchMedia(darkModeQuery);
    function followSystem() {
      if (root.dataset.theme === "system") {
        applyTheme(root, "system", scheme.matches);
      }
    }
    function syncTabs(event: StorageEvent) {
      if (event.key === appearanceStorageKey || event.key === null) {
        applyWorkspaceAppearance(loadAppearance());
      }
    }
    scheme.addEventListener("change", followSystem);
    window.addEventListener("storage", syncTabs);
    return () => {
      scheme.removeEventListener("change", followSystem);
      window.removeEventListener("storage", syncTabs);
    };
  }, []);

  return null;
}
