import { describe, expect, it } from "vitest";
import { demoFacts, demoJobs } from "../apps/web/lib/demo-data";
import { categoryForTitle } from "../apps/web/lib/job-categories";
import {
  approve,
  createApplication,
  deliver,
  revise,
  updateEvidence,
  importJobs,
} from "../apps/web/lib/demo-workflow";

describe("sample application workflow", () => {
  it("classifies manually entered roles in Vietnamese and English", () => {
    expect(categoryForTitle("Kỹ sư giao diện")).toBe("frontend");
    expect(categoryForTitle("KẾ TOÁN tổng hợp")).toBe("finance");
    expect(categoryForTitle("UI/UX Designer")).toBe("design");
    expect(categoryForTitle("Web Backend Developer")).toBe("backend");
    expect(categoryForTitle("Trợ lý điều hành")).toBe("other");
  });

  it("keeps each link outcome and preserves existing drafts when importing duplicates", () => {
    const existing = createApplication(demoJobs[0]);
    const result = importJobs(
      [existing],
      " https://example.com/jobs/101#page ; invalid\nhttps://example.com/jobs/102; https://example.com/jobs/102; https://example.com/private",
    );
    expect(result.outcomes.map((item) => item.result)).toEqual([
      "Đã có",
      "Liên kết không hợp lệ",
      "Đã nhập",
      "Đã có",
      "Cần mô tả",
    ]);
    expect(result.applications).toHaveLength(2);
    expect(result.applications[1]).toBe(existing);
  });

  it("invalidates approval on a CV or destination edit and ignores a stale dispatch", () => {
    const row = createApplication(demoJobs[0]);
    const queued = approve(row, demoFacts, true);
    expect(queued.status).toBe("queued");
    expect(approve(queued, demoFacts, true)).toBe(queued);
    for (const change of [
      { cv: "Nội dung đã sửa" },
      { destination: "new@example.com" },
    ]) {
      const edited = revise(queued, change);
      expect(edited.status).toBe("waiting");
      expect(edited.draft.revision).toBe(2);
      expect(deliver(edited, 1, demoFacts, true)).toBe(edited);
    }
  });

  it("blocks stale evidence and preserves the delivery record for a submitted package", () => {
    const queued = approve(createApplication(demoJobs[0]), demoFacts, true);
    const sent = deliver(queued, 1, demoFacts, true);
    const facts = demoFacts.map((f) =>
      f.id === "taskboard" ? { ...f, confirmed: false } : f,
    );
    expect(updateEvidence(queued, facts).status).toBe("waiting");
    expect(approve(updateEvidence(queued, facts), facts, true).status).toBe(
      "waiting",
    );
    expect(updateEvidence(sent, facts)).toBe(sent);
    expect(sent.status).toBe("sent");
    expect(deliver(queued, 1, demoFacts, false).status).toBe("action");
  });
});
