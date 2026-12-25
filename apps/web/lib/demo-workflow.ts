import {
  demoCandidate,
  demoFacts,
  demoJobs,
  type Fact,
  type Job,
} from "./demo-data";
import { agentOptions, type AgentPreferences } from "./agent-preferences";

export const channels = [
  "Gmail",
  "Google Forms",
  "Nền tảng tuyển dụng",
  "Zalo",
];
export const submission = {
  waiting: "Chờ duyệt",
  queued: "Đã xếp hàng",
  sent: "Đã gửi",
  action: "Cần thao tác",
  unknown: "Chưa xác định kết quả",
  failed: "Gửi thất bại",
};
export type Status = keyof typeof submission;
export type Draft = {
  revision: number;
  cv: string;
  channel: string;
  destination: string;
  subject: string;
  message: string;
  answer: string;
  evidence: Fact[];
};
export type Application = {
  job: Job;
  draft: Draft;
  previous?: Draft;
  status: Status;
  dismissed: boolean;
  updated: string;
  queuedAt?: number;
  sentAt?: number;
  history: string[];
  response?: { status: string; text: string; time: string };
  ambiguous?: string;
};

export function searchText(value: string) {
  return value
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replaceAll("đ", "d");
}

export function jobUrl(value: string) {
  try {
    const url = new URL(value.trim());
    if (
      !["http:", "https:"].includes(url.protocol) ||
      url.username ||
      url.password
    )
      return;
    url.hash = "";
    return url.href;
  } catch {
    return;
  }
}

export function cvSources(job: Job, facts: Fact[]) {
  return facts.filter(
    (f) =>
      f.confirmed &&
      (job.evidence.includes(f.id) ||
        (job.type === "Thực tập" && f.id === "study") ||
        (job.preferred === "Kinh nghiệm làm việc nhóm" &&
          f.id === "team-role")),
  );
}

export function draftFromEvidence(
  evidence: Fact[],
  model: AgentPreferences["model"],
) {
  const detailed = model === "gemini-3.1-pro-preview";
  return evidence
    .map(
      ({ title, excerpt, source }) =>
        (detailed ? title + " · " + source : title) + "\n" + excerpt,
    )
    .join("\n\n");
}

export function createApplication(
  job: Job,
  facts = demoFacts,
  model: AgentPreferences["model"] = agentOptions.model[0].id,
): Application {
  const evidence = cvSources(job, facts);
  return {
    job,
    draft: {
      revision: 1,
      cv: draftFromEvidence(evidence, model),
      channel: job.channel,
      destination: job.destination,
      subject: "Ứng tuyển " + job.title + " – " + demoCandidate.name,
      message:
        "Chào đội ngũ " +
        job.company +
        ",\n\nMình gửi CV ứng tuyển vị trí " +
        job.title +
        ". Cảm ơn anh chị đã xem hồ sơ của mình.\n\n" +
        demoCandidate.name,
      answer: "",
      evidence,
    },
    dismissed: false,
    status: "waiting",
    updated: "24/12/2026",
    history: ["Đã tạo bản nháp số 1"],
  };
}

export function importJobs(
  current: Application[],
  input: string,
  facts = demoFacts,
  model?: AgentPreferences["model"],
) {
  const applications = [...current];
  const urls = input
    .split(/[;\r\n]/)
    .map((s) => s.trim())
    .filter(Boolean);
  const outcomes = urls.map((url) => {
    const key = jobUrl(url);
    if (!key) return { url, result: "Liên kết không hợp lệ" };
    const existing = applications.find((a) => jobUrl(a.job.url) === key);
    if (existing) return { url, result: "Đã có", id: existing.job.id };
    if (key === "https://example.com/jobs/105")
      return { url, result: "Đã đóng" };
    const job = demoJobs.find((j) => j.url === key);
    if (!job) return { url, result: "Cần mô tả" };
    applications.unshift(createApplication(job, facts, model));
    return { url, result: "Đã nhập", id: job.id };
  });
  return { applications, outcomes };
}

function hasCurrentEvidence(row: Application, facts: Fact[]) {
  return row.draft.evidence.every((f) =>
    facts.some(
      (item) =>
        item.id === f.id &&
        item.confirmed &&
        item.title === f.title &&
        item.excerpt === f.excerpt,
    ),
  );
}

export function blocker(row: Application, facts: Fact[]) {
  const { draft, job } = row;
  if (row.dismissed) return "Hãy khôi phục việc làm này.";
  if (
    !draft.evidence.some((f) => job.evidence.includes(f.id)) ||
    !hasCurrentEvidence(row, facts)
  ) {
    return "Kiểm tra nguồn hồ sơ và cập nhật CV từ thông tin đã xác nhận.";
  }
  if (
    !draft.cv.trim() ||
    !draft.message.trim() ||
    (draft.channel === "Gmail" && !draft.subject.trim())
  )
    return "Bổ sung nội dung ứng tuyển.";
  if (job.question && !draft.answer.trim())
    return "Trả lời câu hỏi của nhà tuyển dụng.";
  if (
    draft.channel === "Gmail"
      ? !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.destination)
      : !jobUrl(draft.destination)
  )
    return "Kiểm tra địa chỉ nhận hồ sơ.";
  return "";
}

export function revise(row: Application, changes: Partial<Draft>) {
  if (["sent", "unknown"].includes(row.status)) return row;
  const draft = { ...row.draft, ...changes, revision: row.draft.revision + 1 };
  return {
    ...row,
    previous: row.draft,
    draft,
    status: "waiting" as const,
    queuedAt: undefined,
    updated: "Vừa cập nhật",
    history: [
      ...row.history,
      "Đã cập nhật bản " + draft.revision + " · Chờ duyệt",
    ],
  };
}

export function updateEvidence(row: Application, facts: Fact[]) {
  if (row.status === "waiting" || hasCurrentEvidence(row, facts)) return row;
  return revise(row, {});
}

export function approve(
  row: Application,
  facts: Fact[],
  sending: boolean,
  now = Date.now(),
): Application {
  if (row.status !== "waiting" || blocker(row, facts)) return row;
  const queued = sending && row.draft.channel === "Gmail";
  return {
    ...row,
    status: queued ? "queued" : "action",
    queuedAt: queued ? now : undefined,
    history: [
      ...row.history,
      "Đã duyệt bản " + row.draft.revision + " · " + row.draft.destination,
      queued ? submission.queued : submission.action,
    ],
  };
}

export function deliver(
  row: Application,
  revision: number,
  facts: Fact[],
  sending: boolean,
  now = Date.now(),
): Application {
  if (row.status !== "queued" || row.draft.revision !== revision) return row;
  if (blocker(row, facts)) return revise(row, {});
  const status = sending ? "sent" : "action";
  return {
    ...row,
    status,
    queuedAt: undefined,
    sentAt: sending ? now : undefined,
    history: [
      ...row.history,
      submission[status] + " · Gmail · Bản " + revision,
    ],
  };
}

export function cancel(row: Application): Application {
  if (row.status !== "queued") return row;
  return {
    ...row,
    status: "waiting",
    queuedAt: undefined,
    history: [...row.history, "Đã hủy gửi · Chờ duyệt"],
  };
}

export function syncDemoResponse(row: Application, now: number): Application {
  if (row.status !== "sent" || row.draft.channel !== "Gmail" || row.response) {
    return row;
  }
  const time = new Date(now).toLocaleDateString("vi-VN", {
    timeZone: "Asia/Ho_Chi_Minh",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
  return {
    ...row,
    response: {
      status: "Đã nhận hồ sơ",
      text: row.job.company + " đã nhận được hồ sơ của bạn.",
      time,
    },
    history: [...row.history, "Đã nhận hồ sơ · " + time],
  };
}
