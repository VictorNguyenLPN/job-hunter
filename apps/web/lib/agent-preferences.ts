export const agentStorageKey = "job-hunter:agent-preferences:v1";

export const agentOptions = {
  model: [
    { id: "gemini-3.1-flash-lite", label: "Gemini 3.1 Flash-Lite" },
    { id: "gemini-3.1-pro-preview", label: "Gemini 3.1 Pro Preview" },
  ],
  search: [
    { id: "brave", label: "Brave Search" },
    { id: "tavily", label: "Tavily Search" },
  ],
} as const;

export type AgentPreferences = {
  [Key in keyof typeof agentOptions]: (typeof agentOptions)[Key][number]["id"];
};

export function loadAgentPreferences(
  key = agentStorageKey,
  choices = agentOptions,
): AgentPreferences {
  let saved: Partial<AgentPreferences> | null = null;
  try {
    saved = JSON.parse(localStorage.getItem(key) ?? "null");
  } catch {
    // Storage may be unavailable during server rendering or blocked by the browser.
  }
  return {
    model:
      choices.model.find(({ id }) => id === saved?.model)?.id ??
      choices.model[0].id,
    search:
      choices.search.find(({ id }) => id === saved?.search)?.id ??
      choices.search[0].id,
  };
}
