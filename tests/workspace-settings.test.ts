import { expect, it, vi } from "vitest";
import { loadAgentPreferences } from "../apps/web/lib/agent-preferences";
import {
  initialSettings,
  gmailConnection,
  loadAutomationSettings,
  matchesDiscovery,
} from "../apps/web/lib/automation-settings";
import { demoFacts, demoJobs } from "../apps/web/lib/demo-data";
import {
  approve,
  createApplication,
  deliver,
  importJobs,
  syncDemoResponse,
} from "../apps/web/lib/demo-workflow";

it("filters discovery by work arrangement, seniority, exclusions and search engine", () => {
  const search = (arrangement: string, engine: "brave" | "tavily") =>
    demoJobs.filter((job) =>
      matchesDiscovery(job, { ...initialSettings, arrangement }, engine),
    );
  expect(search("Từ xa", "brave").map((job) => job.id)).toEqual([
    "react-remote",
  ]);
  expect(search("Kết hợp", "tavily").map((job) => job.id)).toEqual([
    "react-hybrid",
  ]);
  expect(search("Kết hợp", "brave")).toEqual([]);
  const job = search("Từ xa", "brave")[0];
  for (const changed of [
    { paused: true },
    { role: "Backend" },
    { level: "Senior" },
    { location: "Huế" },
    { exclusions: "bán hàng, may studio" },
  ]) {
    expect(
      matchesDiscovery(job, { ...initialSettings, ...changed }, "brave"),
    ).toBe(false);
  }
  expect(importJobs([], job.url).applications[0].job.id).toBe(job.id);
});

it("restores account settings without re-enabling disconnected permissions", () => {
  const settings = {
    ...initialSettings,
    paused: true,
    connected: false,
    level: "Senior",
  };
  vi.stubGlobal("sessionStorage", {
    getItem: (key: string) =>
      key === "first" ? JSON.stringify(settings) : null,
  });
  try {
    expect(loadAutomationSettings("first")).toEqual({
      ...settings,
      sending: false,
      tracking: false,
    });
    expect(loadAutomationSettings("second")).toEqual(initialSettings);
  } finally {
    vi.unstubAllGlobals();
  }
});

it("keeps sample service permissions independent when Gmail is disconnected", () => {
  const settings = {
    ...initialSettings,
    linkedIn: "paused" as const,
    drive: "disconnected" as const,
  };
  const disconnected = gmailConnection(settings, false);
  expect(disconnected).toMatchObject({
    connected: false,
    sending: false,
    tracking: false,
    linkedIn: "paused",
    drive: "disconnected",
  });
  vi.stubGlobal("sessionStorage", {
    getItem: () => JSON.stringify(disconnected),
  });
  try {
    expect(loadAutomationSettings("first")).toEqual(disconnected);
    expect(gmailConnection(disconnected, true)).toEqual({
      ...disconnected,
      connected: true,
    });
  } finally {
    vi.unstubAllGlobals();
  }
});

it("restores newly connected apps without enabling them for older accounts", () => {
  const saved = { connected: true, linkedIn: "paused", drive: "enabled" };
  vi.stubGlobal("sessionStorage", {
    getItem: (key: string) =>
      JSON.stringify(
        key === "existing"
          ? saved
          : { ...saved, github: "paused", calendar: "enabled" },
      ),
  });
  try {
    expect(loadAutomationSettings("existing")).toMatchObject({
      ...saved,
      github: "disconnected",
      calendar: "disconnected",
    });
    expect(loadAutomationSettings("updated")).toMatchObject({
      ...saved,
      github: "paused",
      calendar: "enabled",
    });
  } finally {
    vi.unstubAllGlobals();
  }
});

it("uses the saved model only for newly generated drafts", () => {
  const original = createApplication(demoJobs[0]);
  vi.stubGlobal("localStorage", {
    getItem: () =>
      JSON.stringify({ model: "gemini-3.1-pro-preview", search: "tavily" }),
  });
  try {
    const { model, search } = loadAgentPreferences();
    expect(search).toBe("tavily");
    const generated = createApplication(demoJobs[0], demoFacts, model);
    expect(generated.draft.cv).toContain(demoFacts[0].source);
    expect(original.draft.cv).not.toContain(demoFacts[0].source);
    expect(generated.draft.evidence).toEqual(original.draft.evidence);
  } finally {
    vi.unstubAllGlobals();
  }
});

it("synchronizes a sample reply once after a confirmed delivery", () => {
  const queued = approve(createApplication(demoJobs[0]), demoFacts, true);
  const failed = deliver(queued, 1, demoFacts, false);
  const sent = deliver(queued, 1, demoFacts, true);
  expect(syncDemoResponse(failed, 0)).toBe(failed);
  const received = syncDemoResponse(sent, 0);
  expect(received.response?.status).toBe("Đã nhận hồ sơ");
  expect(syncDemoResponse(received, 1)).toBe(received);
});
