"use client";

import {
  ArrowLeft,
  GitCompare,
  Link2,
  ListChecks,
} from "@/components/ui/icons";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { useDemo } from "@/components/demo-workspace";
import { PageHeading } from "@/components/page-heading";
import { Disclosure } from "@/components/ui/disclosure";
import { Button } from "@/components/ui/button";
import { agentOptions, loadAgentPreferences } from "@/lib/agent-preferences";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { demoCandidate } from "@/lib/demo-data";
import {
  blocker,
  channels,
  cvSources,
  draftFromEvidence,
  revise,
  type Application,
  type Draft,
} from "@/lib/demo-workflow";
import { CvActions, History } from "./cv-actions";

function CvEditor({ row, onClose }: { row: Application; onClose: () => void }) {
  const { facts, update } = useDemo();
  const { draft, job } = row;
  const [cv, setCv] = useState(draft.cv);
  const [proposal, setProposal] = useState<{ text: string; model: string }>();
  const [channel, setChannel] = useState(draft.channel);
  const [error, setError] = useState("");
  const manual = job.type === "Tự nhập";
  const [evidenceId, setEvidenceId] = useState(job.evidence[0] ?? "");
  const target = manual
    ? { ...job, evidence: evidenceId ? [evidenceId] : [] }
    : job;
  const sources = cvSources(target, facts);
  const form = useRef<HTMLFormElement>(null);
  useEffect(() => {
    form.current?.focus();
  }, []);

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const field = (key: string) => String(data.get(key) ?? "").trim();
    const changes = {
      cv: cv.trim(),
      channel,
      destination: field("destination"),
      subject: field("subject"),
      message: field("message"),
      answer: field("answer"),
      evidence: sources,
    };
    if (!changes.cv || !changes.message || !changes.destination) {
      setError("Kiểm tra nội dung CV, lời nhắn và nơi nhận.");
      return;
    }
    if (
      Object.entries(changes).some(
        ([key, value]) =>
          key !== "evidence" && draft[key as keyof Draft] !== value,
      ) ||
      blocker(row, facts) ||
      evidenceId !== (job.evidence[0] ?? "")
    ) {
      update(job.id, (current) => revise({ ...current, job: target }, changes));
    }
    onClose();
  }
  return (
    <form
      ref={form}
      tabIndex={-1}
      className="workspace-panel space-y-(--cell-padding) scroll-mt-4 p-(--panel-padding)"
      onSubmit={save}
    >
      <h2 className="text-xl font-semibold">Chỉnh sửa bản {draft.revision}</h2>
      <p className="text-muted-foreground text-sm">
        Khi lưu thay đổi, bạn cần duyệt lại trước khi gửi hoặc tải CV.
      </p>
      {manual && (
        <div className="space-y-(--field-gap)">
          <Label htmlFor="cv-evidence">Bằng chứng cho yêu cầu công việc</Label>
          <Select
            id="cv-evidence"
            value={evidenceId}
            onChange={(event) => {
              setEvidenceId(event.target.value);
              setProposal(undefined);
            }}
          >
            <option value="">Chưa có bằng chứng</option>
            {facts
              .filter((f) => f.confirmed)
              .map((f) => (
                <option key={f.id} value={f.id}>
                  {f.title}
                </option>
              ))}
          </Select>
        </div>
      )}
      <div className="space-y-(--field-gap)">
        <Label htmlFor="cv-text">Nội dung CV</Label>
        <Textarea
          id="cv-text"
          required
          rows={6}
          maxLength={5000}
          value={cv}
          onChange={(event) => setCv(event.target.value)}
        />
        <p className="text-muted-foreground text-sm">
          Căn cứ hồ sơ ·{" "}
          {sources.map((f) => f.title).join(" · ") ||
            "Chưa có thông tin đã xác nhận"}
        </p>
        <Button
          variant="outline"
          disabled={!sources.length}
          onClick={() => {
            const { model } = loadAgentPreferences();
            setProposal({
              text: draftFromEvidence(sources, model),
              model: agentOptions.model.find((option) => option.id === model)!
                .label,
            });
          }}
        >
          Viết lại từ hồ sơ mẫu
        </Button>
        {proposal && (
          <div className="bg-muted space-y-(--row-padding) rounded-lg p-(--cell-padding)">
            <h3 className="text-sm font-medium">
              Đề xuất từ thông tin đã xác nhận · {proposal.model}
            </h3>
            <p className="text-sm whitespace-pre-wrap break-words">
              {proposal.text}
            </p>
            <div className="flex flex-wrap gap-2">
              <Button
                variant="outline"
                onClick={() => {
                  setCv(proposal.text);
                  setProposal(undefined);
                }}
              >
                Áp dụng
              </Button>
              <Button variant="ghost" onClick={() => setProposal(undefined)}>
                Giữ bản hiện tại
              </Button>
            </div>
          </div>
        )}
      </div>
      <div className="space-y-(--field-gap)">
        <Label htmlFor="channel">Kênh nộp</Label>
        <Select
          id="channel"
          value={channel}
          onChange={(event) => setChannel(event.target.value)}
        >
          {channels.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </Select>
      </div>
      <div className="space-y-(--field-gap)">
        <Label htmlFor="destination">
          {channel === "Gmail" ? "Email người nhận" : "Liên kết nhận hồ sơ"}
        </Label>
        <Input
          name="destination"
          id="destination"
          type={channel === "Gmail" ? "email" : "url"}
          required
          defaultValue={draft.destination}
          maxLength={500}
        />
      </div>
      {channel === "Gmail" && (
        <div className="space-y-(--field-gap)">
          <Label htmlFor="subject">Tiêu đề email</Label>
          <Input
            id="subject"
            name="subject"
            defaultValue={draft.subject}
            required
            maxLength={240}
          />
        </div>
      )}
      <div className="space-y-(--field-gap)">
        <Label htmlFor="message">Lời nhắn</Label>
        <Textarea
          name="message"
          id="message"
          defaultValue={draft.message}
          required
          maxLength={3000}
        />
      </div>
      {job.question && (
        <div className="space-y-(--field-gap)">
          <Label htmlFor="answer">{job.question}</Label>
          <Input
            name="answer"
            id="answer"
            defaultValue={draft.answer}
            required
            maxLength={240}
          />
        </div>
      )}
      {error && (
        <p role="alert" className="text-destructive text-sm">
          {error}
        </p>
      )}
      <div className="flex flex-wrap gap-2">
        <Button type="submit">Lưu thay đổi</Button>
        <Button variant="ghost" onClick={onClose}>
          Hủy
        </Button>
      </div>
    </form>
  );
}

function Changes({ before, after }: { before: Draft; after: Draft }) {
  const fields = [
    ["cv", "Nội dung CV"],
    ["channel", "Kênh nộp"],
    ["destination", "Nơi nhận"],
    ["subject", "Tiêu đề"],
    ["message", "Lời nhắn"],
    ["answer", "Câu trả lời"],
  ] as const;
  const changed = fields.filter(([field]) => before[field] !== after[field]);
  return (
    <Disclosure title={"So sánh với bản " + before.revision} icon={GitCompare}>
      <div className="space-y-(--cell-padding) pb-(--cell-padding) text-sm break-words">
        {!changed.length && <p>Đã cập nhật bằng chứng cho bản này.</p>}
        {changed.map(([field, label]) => (
          <section key={field} className="space-y-(--field-gap)">
            <h3 className="font-medium">{label}</h3>
            <div className="grid gap-(--row-padding) sm:grid-cols-2">
              {[before, after].map((item) => (
                <div
                  key={item.revision}
                  className="bg-muted space-y-(--field-gap) rounded-lg p-(--row-padding)"
                >
                  <p className="text-muted-foreground text-xs">
                    Bản {item.revision}
                  </p>
                  <p className="whitespace-pre-wrap">
                    {item[field] || "Chưa có"}
                  </p>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </Disclosure>
  );
}

export function CvReview({ jobId }: { jobId?: string }) {
  const { rows, facts, update, setRows } = useDemo();
  const router = useRouter();
  const [editing, setEditing] = useState(false);
  const available = rows.filter((row) => !row.dismissed);
  const row = jobId ? rows.find((row) => row.job.id === jobId) : available[0];
  if (!row)
    return (
      <>
        <PageHeading
          title="Duyệt CV"
          description="Không tìm thấy bản nháp này trong phiên hiện tại."
        />
        <Button asChild>
          <Link href="/">Về tổng quan</Link>
        </Button>
      </>
    );
  const { job, draft } = row;

  function deleteDraft() {
    if (
      !window.confirm(
        "Xóa bản nháp cho " + job.company + " khỏi danh sách ứng tuyển?",
      )
    )
      return;
    setRows(rows.filter((item) => item.job.id !== job.id));
    router.replace("/");
  }

  return (
    <>
      <div className="print:hidden">
        <PageHeading
          title="Duyệt CV"
          toolbar={
            <div className="flex min-w-0 items-center gap-2">
              <Select
                aria-label="Đơn ứng tuyển"
                title={job.company + " · " + job.title}
                className="@2xl:w-56"
                id="opening"
                value={job.id}
                onChange={(event) => {
                  setEditing(false);
                  router.push("/cv?job=" + event.target.value);
                }}
              >
                {rows.map(({ job: item }) => (
                  <option key={item.id} value={item.id}>
                    {item.company}
                    {rows.some(
                      (other) =>
                        other.job.id !== item.id &&
                        other.job.company === item.company,
                    ) && " · " + item.title}
                  </option>
                ))}
              </Select>
              <Button
                asChild
                variant="ghost"
                size="icon"
                className="hidden size-(--button-height) min-h-(--button-height) @2xl:inline-flex"
              >
                <Link href="/" title="Về tổng quan" aria-label="Về tổng quan">
                  <ArrowLeft aria-hidden="true" />
                </Link>
              </Button>
            </div>
          }
        />
      </div>
      <div className="grid items-start gap-(--component-gap) md:gap-(--section-gap) lg:grid-cols-[minmax(0,1fr)_18rem] lg:grid-rows-[auto_1fr] lg:gap-(--workspace-gap) xl:grid-cols-[minmax(0,1fr)_20rem] print:block">
        <div className="min-w-0">
          <article
            className="workspace-panel cv-document space-y-4 p-4 break-words sm:space-y-6 sm:p-6 lg:p-8 print:border-0 print:bg-white print:p-0 print:text-black print:shadow-none"
            aria-labelledby="preview-heading"
          >
            <header className="border-border space-y-2 border-b pb-4">
              <div className="flex items-baseline justify-between gap-2">
                <h2
                  id="preview-heading"
                  className="text-2xl font-[600] tracking-tight sm:text-3xl"
                >
                  {demoCandidate.name}
                </h2>
                <span className="text-muted-foreground shrink-0 text-xs print:hidden">
                  Bản {draft.revision}
                </span>
              </div>
              <p>{job.title}</p>
              <p className="text-muted-foreground text-sm print:text-black">
                {demoCandidate.email}
              </p>
            </header>
            <section className="space-y-2">
              <h3 className="text-xl font-[600]">Kinh nghiệm và học vấn</h3>
              <p className="text-sm/6 whitespace-pre-wrap">
                {draft.cv || "Chưa có thông tin phù hợp."}
              </p>
            </section>
          </article>
        </div>
        <div className="min-w-0 space-y-(--component-gap) lg:row-span-2 print:hidden">
          {editing && row.status !== "sent" ? (
            <CvEditor row={row} onClose={() => setEditing(false)} />
          ) : (
            <CvActions
              row={row}
              edit={() => setEditing(true)}
              deleteDraft={row.status === "waiting" ? deleteDraft : undefined}
            />
          )}
          {row.dismissed && (
            <Button
              variant="outline"
              onClick={() =>
                update(job.id, (current) => ({ ...current, dismissed: false }))
              }
            >
              Khôi phục việc làm
            </Button>
          )}
        </div>
        <div className="workspace-panel workspace-rows print:hidden">
          <Disclosure
            icon={Link2}
            title={"Bằng chứng (" + draft.evidence.length + ")"}
          >
            {draft.evidence.length === 0 && (
              <p className="text-muted-foreground">Chưa có bằng chứng.</p>
            )}
            {draft.evidence.map((item) =>
              facts.some((f) => f.id === item.id) ? (
                <Link
                  key={item.id}
                  href={"/profile#" + item.id}
                  className="flex min-h-(--control-height) items-center text-sm underline underline-offset-4"
                >
                  {item.source} · {item.location}
                </Link>
              ) : (
                <p key={item.id} className="text-warning-foreground">
                  {item.source} · Đã xóa
                </p>
              ),
            )}
          </Disclosure>
          {row.previous && <Changes before={row.previous} after={draft} />}
          <Disclosure icon={ListChecks} title="Yêu cầu công việc">
            <p>
              {job.required} ·{" "}
              {facts.some((f) => job.evidence.includes(f.id) && f.confirmed)
                ? "Đã có bằng chứng"
                : "Chưa có bằng chứng"}
            </p>
            <p className="text-muted-foreground">Ưu tiên · {job.preferred}</p>
            {job.url && (
              <a
                href={job.url}
                rel="noreferrer"
                target="_blank"
                className="inline-flex min-h-(--control-height) items-center underline underline-offset-4"
              >
                Tin gốc trên {job.source}
              </a>
            )}
          </Disclosure>
          <History row={row} />
        </div>
      </div>
    </>
  );
}
