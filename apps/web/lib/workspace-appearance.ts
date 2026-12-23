import {
  applyAppearance,
  saveAppearance,
} from "../../../assets/brand/appearance";

export const appearanceChangedEvent = "job-hunter:appearance-changed";

export function updateWorkspaceAppearance(value: unknown) {
  const appearance = saveAppearance(value);
  applyAppearance(document.documentElement, appearance);
  window.dispatchEvent(
    new CustomEvent(appearanceChangedEvent, { detail: appearance }),
  );
}
