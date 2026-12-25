"use client";

import { useState, type FormEvent } from "react";
import { SettingsSelect } from "@/components/settings-select";
import { Button } from "@/components/ui/button";
import {
  agentOptions as options,
  agentStorageKey,
  loadAgentPreferences,
  type AgentPreferences,
} from "@/lib/agent-preferences";
import { InitialSettingsScript } from "../initial-settings-script";

export const agentDescriptions = {
  model: "Mô hình dùng để đọc hồ sơ, phân tích mô tả công việc và soạn CV.",
  search: "Nguồn tìm kiếm dùng để khám phá tin tuyển dụng công khai.",
  note: "Cấu hình đã lưu áp dụng cho lần quét việc làm và soạn CV tiếp theo. Bản mẫu mô phỏng kết quả ngay trong trình duyệt.",
};

const initialControls = `{
  const preferences = (${loadAgentPreferences})(${JSON.stringify(agentStorageKey)}, ${JSON.stringify(options)});
  document.getElementById("agent-model").value = preferences.model;
  document.getElementById("agent-search").value = preferences.search;
}`;

export function AgentSettings() {
  const [preferences, setPreferences] = useState(loadAgentPreferences);
  const [status, setStatus] = useState("");

  function updatePreference(field: keyof AgentPreferences, value: string) {
    const option = options[field].find(({ id }) => id === value);
    if (!option) return;

    setPreferences((current) => ({ ...current, [field]: option.id }));
    setStatus("");
  }

  function savePreferences(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      localStorage.setItem(agentStorageKey, JSON.stringify(preferences));
      setStatus("Đã lưu cấu hình trên trình duyệt.");
    } catch {
      setStatus("Trình duyệt không cho phép lưu cấu hình.");
    }
  }

  return (
    <form
      onSubmit={savePreferences}
      className="workspace-panel workspace-rows @container"
    >
      <SettingsSelect
        id="agent-model"
        label="Mô hình ngôn ngữ (LLM)"
        description={agentDescriptions.model}
        value={preferences.model}
        onChange={(event) => updatePreference("model", event.target.value)}
      >
        {options.model.map(({ id, label }) => (
          <option key={id} value={id}>
            {label}
          </option>
        ))}
      </SettingsSelect>
      <SettingsSelect
        id="agent-search"
        label="Công cụ tìm kiếm"
        description={agentDescriptions.search}
        value={preferences.search}
        onChange={(event) => updatePreference("search", event.target.value)}
      >
        {options.search.map(({ id, label }) => (
          <option key={id} value={id}>
            {label}
          </option>
        ))}
      </SettingsSelect>
      <div className="space-y-(--row-padding) py-(--cell-padding)">
        <p className="text-muted-foreground text-sm text-pretty">
          {agentDescriptions.note}
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <Button type="submit">Lưu cấu hình</Button>
          <p role="status" className="text-muted-foreground text-sm">
            {status}
          </p>
        </div>
      </div>
      <InitialSettingsScript source={initialControls} />
    </form>
  );
}
