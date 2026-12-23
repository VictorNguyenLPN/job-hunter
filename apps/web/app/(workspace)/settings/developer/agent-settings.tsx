"use client";

import { useEffect, useState, type FormEvent } from "react";
import { SettingsSelect } from "@/components/settings-select";
import { Button } from "@/components/ui/button";

const storageKey = "job-hunter:agent-preferences:v1";

const options = {
  model: [
    { id: "gemini-3.1-flash-lite", label: "Gemini 3.1 Flash-Lite" },
    { id: "gemini-3.1-pro-preview", label: "Gemini 3.1 Pro Preview" },
  ],
  search: [
    { id: "brave", label: "Brave Search" },
    { id: "tavily", label: "Tavily Search" },
  ],
} as const;

type AgentPreferences = {
  [Key in keyof typeof options]: (typeof options)[Key][number]["id"];
};

const defaultPreferences: AgentPreferences = {
  model: options.model[0].id,
  search: options.search[0].id,
};

function loadPreferences(): AgentPreferences {
  try {
    const saved = JSON.parse(
      localStorage.getItem(storageKey) ?? "null",
    ) as Partial<AgentPreferences> | null;
    return {
      model:
        options.model.find(({ id }) => id === saved?.model)?.id ??
        defaultPreferences.model,
      search:
        options.search.find(({ id }) => id === saved?.search)?.id ??
        defaultPreferences.search,
    };
  } catch {
    return defaultPreferences;
  }
}

export function AgentSettings() {
  const [preferences, setPreferences] = useState(defaultPreferences);
  const [status, setStatus] = useState("");

  useEffect(() => {
    setPreferences(loadPreferences());
  }, []);

  function updatePreference(field: keyof AgentPreferences, value: string) {
    const option = options[field].find(({ id }) => id === value);
    if (!option) return;

    setPreferences((current) => ({ ...current, [field]: option.id }));
    setStatus("");
  }

  function savePreferences(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      localStorage.setItem(storageKey, JSON.stringify(preferences));
      setStatus("Đã lưu cấu hình trên trình duyệt.");
    } catch {
      setStatus("Trình duyệt không cho phép lưu cấu hình.");
    }
  }

  return (
    <form onSubmit={savePreferences} className="border-border border-t">
      <SettingsSelect
        id="agent-model"
        label="Mô hình ngôn ngữ (LLM)"
        description="Mô hình dùng để đọc hồ sơ, phân tích mô tả công việc và soạn CV."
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
        description="Nguồn tìm kiếm dùng để khám phá tin tuyển dụng công khai."
        value={preferences.search}
        onChange={(event) => updatePreference("search", event.target.value)}
      >
        {options.search.map(({ id, label }) => (
          <option key={id} value={id}>
            {label}
          </option>
        ))}
      </SettingsSelect>
      <p className="text-muted-foreground pt-4 text-sm">
        Bản mẫu lưu lựa chọn trên trình duyệt và chưa gửi yêu cầu tới nhà cung
        cấp.
      </p>
      <div className="flex flex-wrap items-center gap-3 pt-4">
        <Button type="submit">Lưu cấu hình</Button>
        <p role="status" className="text-muted-foreground text-sm">
          {status}
        </p>
      </div>
    </form>
  );
}
