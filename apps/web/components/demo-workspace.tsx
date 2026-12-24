"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { demoFacts, demoJobs, type Fact } from "@/lib/demo-data";
import {
  initialSettings,
  loadAutomationSettings,
  type AutomationSettings,
} from "@/lib/automation-settings";
import {
  createApplication,
  deliver,
  syncDemoResponse,
  updateEvidence,
  type Application,
} from "@/lib/demo-workflow";

const initialRows = (): Application[] => {
  const rows = demoJobs.slice(0, 3).map((job) => createApplication(job));
  const sent = rows[2];
  rows[2] = {
    ...sent,
    status: "sent",
    sentAt: Date.UTC(2026, 11, 22),
    updated: "22/12/2026",
    history: [
      ...sent.history,
      "Đã duyệt bản 1 · 22/12/2026",
      "Đã gửi · Gmail · 22/12/2026",
    ],
    response: {
      status: "Đã nhận hồ sơ",
      text: "Tán Lab đã nhận được hồ sơ của bạn. Chúng tôi sẽ liên hệ sau khi xem xét.",
      time: "23/12/2026",
    },
    ambiguous: "Bạn có thể trao đổi với chúng tôi vào chiều thứ Sáu không?",
  };
  const unknown = createApplication(demoJobs[4]);
  const failed = createApplication(demoJobs[5]);
  return [
    ...rows,
    {
      ...unknown,
      status: "unknown",
      history: [
        ...unknown.history,
        "Đã duyệt bản 1",
        "Mất kết nối khi gửi qua Gmail · Chưa xác định kết quả",
      ],
    },
    {
      ...failed,
      status: "failed",
      history: [
        ...failed.history,
        "Đã duyệt bản 1",
        "Gmail từ chối địa chỉ nhận trước khi gửi",
      ],
    },
  ];
};

type Workspace = {
  rows: Application[];
  facts: Fact[];
  settings: AutomationSettings;
  update: (id: string, change: (row: Application) => Application) => void;
  setRows: (rows: Application[]) => void;
  setFacts: (facts: Fact[]) => void;
  setSettings: (settings: AutomationSettings) => void;
};
const DemoContext = createContext<Workspace | null>(null);

export function useDemo() {
  const state = useContext(DemoContext);
  if (!state) throw new Error("Missing demo workspace");
  return state;
}

export function DemoWorkspace({
  accountId,
  children,
}: {
  accountId: string;
  children: ReactNode;
}) {
  const storageKey = "job-hunter:automation:v1:" + accountId;
  const [rows, setRows] = useState(initialRows);
  const [facts, setFacts] = useState(demoFacts);
  const [settings, setSettings] = useState(initialSettings);
  const sending = settings.connected && settings.sending;
  const tracking = settings.connected && settings.tracking;

  useEffect(() => {
    setSettings(loadAutomationSettings(storageKey));
  }, [storageKey]);

  useEffect(() => {
    if (
      !tracking ||
      !rows.some(
        (row) =>
          row.status === "sent" &&
          row.draft.channel === "Gmail" &&
          !row.response,
      )
    )
      return;
    const now = Date.now();
    setRows((current) => current.map((row) => syncDemoResponse(row, now)));
  }, [rows, tracking]);

  useEffect(() => {
    const timers = rows
      .filter((row) => row.status === "queued")
      .map((row) => {
        const delay = Math.max(0, (row.queuedAt ?? 0) + 15000 - Date.now());
        return window.setTimeout(() => {
          const now = Date.now();
          setRows((current) =>
            current.map((item) =>
              item === row
                ? deliver(item, row.draft.revision, facts, sending, now)
                : item,
            ),
          );
        }, delay);
      });
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [rows, facts, sending]);

  function update(id: string, change: (row: Application) => Application) {
    setRows((current) =>
      current.map((row) => (row.job.id === id ? change(row) : row)),
    );
  }

  function changeFacts(next: Fact[]) {
    setFacts(next);
    setRows((current) => current.map((row) => updateEvidence(row, next)));
  }

  function changeSettings(next: AutomationSettings) {
    setSettings(next);
    try {
      sessionStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      // Keep the current workspace usable when browser storage is unavailable.
    }
    if (!next.connected || !next.sending) {
      setRows((current) =>
        current.map((row) => deliver(row, row.draft.revision, facts, false)),
      );
    }
  }

  return (
    <DemoContext.Provider
      value={{
        rows,
        facts,
        settings,
        update,
        setRows,
        setFacts: changeFacts,
        setSettings: changeSettings,
      }}
    >
      {children}
    </DemoContext.Provider>
  );
}
