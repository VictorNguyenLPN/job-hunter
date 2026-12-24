import {
  applyAppearance,
  saveAppearance,
  type Appearance,
} from "../../../assets/brand/appearance";

export const appearanceChangedEvent = "job-hunter:appearance-changed";

export function applyWorkspaceAppearance(appearance: Appearance) {
  applyAppearance(document.documentElement, appearance);
  window.dispatchEvent(
    new CustomEvent(appearanceChangedEvent, { detail: appearance }),
  );
}

export function updateWorkspaceAppearance(value: unknown) {
  applyWorkspaceAppearance(saveAppearance(value));
}
