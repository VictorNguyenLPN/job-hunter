"use client";

import { useEffect, useState } from "react";
import { SettingsSelect } from "@/components/settings-select";
import {
  appearanceChangedEvent,
  updateWorkspaceAppearance,
} from "@/lib/workspace-appearance";
import {
  appearanceOptions,
  defaultAppearance,
  loadAppearance,
  normalizeAppearance,
  type Appearance,
} from "../../../../../../assets/brand/appearance";

const fields = [
  { setting: "theme", label: "Chế độ hiển thị" },
  { setting: "palette", label: "Bảng màu" },
  { setting: "language", label: "Ngôn ngữ" },
  { setting: "font", label: "Phông chữ" },
] as const;

export function AppearanceSettings() {
  const [appearance, setAppearance] = useState<Appearance>(defaultAppearance);

  useEffect(() => {
    setAppearance(loadAppearance());

    function syncAppearance(event: Event) {
      setAppearance(
        normalizeAppearance((event as CustomEvent<unknown>).detail),
      );
    }

    window.addEventListener(appearanceChangedEvent, syncAppearance);
    return () =>
      window.removeEventListener(appearanceChangedEvent, syncAppearance);
  }, []);

  return (
    <div className="border-border border-t">
      {fields.map(({ setting, label }) => (
        <SettingsSelect
          key={setting}
          id={`appearance-${setting}`}
          label={label}
          description={
            setting === "font" && appearance.font === "openai-sans"
              ? "Dùng OpenAI Sans đã cài trên thiết bị. Khi máy chưa có font này, ứng dụng hiển thị bằng Geist Sans."
              : undefined
          }
          value={appearance[setting]}
          onChange={(event) =>
            updateWorkspaceAppearance({
              ...appearance,
              [setting]: event.target.value,
            })
          }
        >
          {appearanceOptions[setting].map((option) => (
            <option
              key={option.id}
              value={option.id}
              disabled={"available" in option && !option.available}
            >
              {option.label}
            </option>
          ))}
        </SettingsSelect>
      ))}
    </div>
  );
}
