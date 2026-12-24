"use client";

import {
  Check,
  Download,
  History as HistoryIcon,
  Pencil,
  Paperclip,
  Mail,
  Trash2,
} from "lucide-react";
import { useRef } from "react";
import { Dialog } from "@/components/ui/dialog";
import { IconButton } from "@/components/ui/icon-button";
import { Disclosure } from "@/components/ui/disclosure";
import Link from "next/link";
import { useDemo } from "@/components/demo-workspace";
import { StatusLabel } from "@/components/status-label";
import { Button } from "@/components/ui/button";
import { demoCandidate } from "@/lib/demo-data";
import {
  approve,
  blocker,
  cancel,
  submission,
  type Application,
} from "@/lib/demo-workflow";

function download(row: Application, format: "md" | "tex") {
  const { job, draft } = row;
  const markdown = (value: string) =>
    value.replace(/[\\`*_{}[\]()#+\-.!|>~<]/g, "\\$&");
  const tex = (value: string) =>
    value
      .replace(
        /[\\{}$&#_%^~]/g,
        (c) =>
          (
            ({
              "\\": "\\textbackslash{}",
              "^": "\\textasciicircum{}",
              "~": "\\textasciitilde{}",
            }) as Record<string, string>
          )[c] ?? "\\" + c,
      )
      .replaceAll("\n", "\n\\par ");
  const body =
    format === "md"
      ? [
          "# " + demoCandidate.name,
          markdown(job.title),
          demoCandidate.email,
          "## Kinh nghiệm và học vấn",
          markdown(draft.cv),
        ].join("\n\n")
      : [
          "\\documentclass{article}",
          "\\usepackage[T5]{fontenc}",
          "\\usepackage[utf8]{inputenc}",
          "\\begin{document}",
          "\\section*{" + demoCandidate.name + "}",
          tex(job.title),
          "\\par " + demoCandidate.email,
          "\\subsection*{Kinh nghiệm và học vấn}",
          tex(draft.cv),
          "\\end{document}",
        ].join("\n");
  const url = URL.createObjectURL(
    new Blob([body], { type: "text/plain;charset=utf-8" }),
  );
  const link = document.createElement("a");
  link.href = url;
  link.download = "CV-Minh-Anh-v" + draft.revision + "." + format;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function CvActions({
  row,
  edit,
  deleteDraft,
}: {
  row: Application;
  edit: () => void;
  deleteDraft?: () => void;
}) {
  const { facts, settings, update } = useDemo();
  const { job, draft, status } = row;
  const issue = blocker(row, facts);
  const sending = settings.connected && settings.sending;
  const approved = status !== "waiting" && !issue;
  const downloads = useRef<HTMLDialogElement>(null);
  const locked = status === "sent" || status === "unknown";
  return (
    <section
      aria-labelledby="destination-heading"
      className="workspace-panel space-y-(--cell-padding) p-(--panel-padding) break-words"
    >
      <div className="flex items-center justify-between gap-2">
        <h2 id="destination-heading" className="text-xl font-semibold">
          Nơi nhận
        </h2>
        <div className="flex items-center [&_button]:hover:bg-secondary">
          {!locked && !row.dismissed && (
            <IconButton icon={Pencil} label="Chỉnh sửa hồ sơ" onClick={edit} />
          )}
          {approved && (
            <IconButton
              icon={Download}
              label="Tải CV"
              onClick={() => downloads.current?.showModal()}
            />
          )}
          {deleteDraft && (
            <IconButton
              label="Xóa bản nháp"
              icon={Trash2}
              className="text-destructive"
              onClick={deleteDraft}
            />
          )}
        </div>
      </div>
      <div className="space-y-1">
        <p className="font-medium">{job.company}</p>
        <p className="text-sm wrap-anywhere">
          {draft.destination || "Chưa có nơi nhận"}
        </p>
        <p className="text-muted-foreground text-xs">
          {draft.channel}
          {draft.channel === "Gmail" && " · Từ " + demoCandidate.email}
        </p>
      </div>
      <div className="border-border space-y-(--row-padding) border-t pt-(--cell-padding) text-sm">
        {draft.channel === "Gmail" && (
          <p className="flex items-start gap-2 font-medium">
            <Mail
              className="text-muted-foreground mt-0.5 size-4 shrink-0"
              aria-hidden="true"
            />
            {draft.subject}
          </p>
        )}
        <p className="whitespace-pre-wrap text-pretty">{draft.message}</p>
        {job.question && (
          <div className="space-y-1">
            <p className="font-medium">{job.question}</p>
            <p className={draft.answer ? "" : "text-warning-foreground"}>
              {draft.answer || "Cần trả lời"}
            </p>
          </div>
        )}
        <p className="text-muted-foreground flex items-center gap-2 text-xs">
          <Paperclip aria-hidden="true" className="size-4" />
          CV bản {draft.revision} (PDF)
        </p>
      </div>
      <div className="border-border flex flex-wrap items-center justify-between gap-2 border-t pt-(--cell-padding)">
        <span role="status">
          <StatusLabel
            tone={
              status === "sent"
                ? "success"
                : status === "failed"
                  ? "error"
                  : status === "waiting" || status === "queued"
                    ? "neutral"
                    : "warning"
            }
          >
            {submission[status]}
          </StatusLabel>
        </span>
        {approved && (
          <span className="text-muted-foreground text-xs">Đã duyệt</span>
        )}
      </div>
      {status === "waiting" && (
        <>
          {issue && <p className="text-sm">{issue}</p>}
          {!issue && (
            <p className="text-muted-foreground text-sm">
              {draft.channel === "Gmail" && sending
                ? "Mô phỏng gửi sau 15 giây. Có thể hủy trước khi gửi."
                : "Bạn sẽ tự nộp sau khi duyệt."}
            </p>
          )}
          <Button
            className="w-full"
            disabled={!!issue}
            onClick={() =>
              update(job.id, (current) => approve(current, facts, sending))
            }
          >
            <Check aria-hidden="true" />
            Duyệt và nộp
          </Button>
        </>
      )}
      {status === "queued" && (
        <>
          <p className="text-sm">Đang chờ gửi qua Gmail.</p>
          <Button
            variant="outline"
            className="w-full"
            onClick={() => update(job.id, cancel)}
          >
            Hủy gửi
          </Button>
        </>
      )}
      {status === "action" && (
        <>
          <p className="text-sm">
            {draft.channel === "Gmail"
              ? "Bật quyền gửi và duyệt lại hồ sơ."
              : "Tải CV và hoàn tất hồ sơ qua " + draft.channel + "."}
          </p>
          {draft.channel === "Gmail" && sending ? (
            <Button
              variant="outline"
              onClick={() =>
                update(job.id, (current) => ({
                  ...current,
                  status: "waiting",
                  history: [...current.history, "Đã mở lại để duyệt"],
                }))
              }
            >
              Duyệt lại
            </Button>
          ) : draft.channel === "Gmail" ? (
            <Button asChild variant="outline">
              <Link href="/settings/automation">Quản lý quyền</Link>
            </Button>
          ) : (
            <Button
              variant="outline"
              onClick={() => {
                const sentAt = Date.now();
                update(job.id, (current) => ({
                  ...current,
                  status: "sent",
                  sentAt,
                  history: [
                    ...current.history,
                    "Đã ghi nhận nộp thủ công · " + draft.channel,
                  ],
                }));
              }}
            >
              Ghi nhận đã nộp
            </Button>
          )}
        </>
      )}
      {status === "unknown" && (
        <p className="text-sm">
          Gmail chưa xác nhận kết quả. Kiểm tra thư đã gửi trước khi xử lý tiếp.
        </p>
      )}
      {status === "failed" && (
        <p className="text-sm">
          Gmail từ chối địa chỉ nhận. Sửa email rồi duyệt lại hồ sơ.
        </p>
      )}
      <Dialog dialogRef={downloads} title={"Tải CV · Bản " + draft.revision}>
        <div className="grid gap-2 sm:grid-cols-3">
          <Button
            variant="outline"
            disabled={!approved}
            onClick={() => window.print()}
          >
            PDF
          </Button>
          <Button
            variant="outline"
            disabled={!approved}
            onClick={() => download(row, "md")}
          >
            Markdown
          </Button>
          <Button
            variant="outline"
            disabled={!approved}
            onClick={() => download(row, "tex")}
          >
            LaTeX
          </Button>
        </div>
        <p className="text-muted-foreground mt-3 text-sm">
          Với PDF, chọn Lưu dưới dạng PDF trong hộp thoại in.
        </p>
      </Dialog>
    </section>
  );
}

export function History({ row }: { row: Application }) {
  const { settings, update } = useDemo();
  const { job, response, ambiguous } = row;
  return (
    <Disclosure
      id="history"
      icon={HistoryIcon}
      title={ambiguous ? "Lịch sử · Cần xem lại" : "Lịch sử ứng tuyển"}
    >
      <ol className="divide-border border-border divide-y border-y">
        {row.history.map((event, index) => (
          <li key={index} className="py-(--row-padding)">
            {event}
          </li>
        ))}
      </ol>
      {!settings.tracking && (
        <p className="text-muted-foreground">
          Đã tạm dừng theo dõi.{" "}
          <Link
            href="/settings/automation"
            className="underline underline-offset-4"
          >
            Quản lý quyền
          </Link>
        </p>
      )}
      {response && (
        <div className="space-y-2">
          <p className="font-medium">
            {response.status} · {response.time}
          </p>
          <p className="text-muted-foreground">
            Thư mẫu từ {job.company} · Gmail
          </p>
          <blockquote className="border-border border-l-2 pl-3">
            {response.text}
          </blockquote>
        </div>
      )}
      {ambiguous && (
        <div className="bg-muted space-y-(--row-padding) rounded-lg p-(--cell-padding)">
          <StatusLabel tone="warning">Cần xem lại</StatusLabel>
          <p>{ambiguous}</p>
          <p className="text-muted-foreground">
            Chưa rõ đây có phải lời mời phỏng vấn. Trạng thái gần nhất vẫn được
            giữ.
          </p>
          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              onClick={() =>
                update(job.id, (current) => ({
                  ...current,
                  ambiguous: undefined,
                  response: {
                    status: "Mời phỏng vấn",
                    text: ambiguous,
                    time: "24/12/2026",
                  },
                  history: [
                    ...current.history,
                    "Đã xác nhận lời mời phỏng vấn",
                  ],
                }))
              }
            >
              Xác nhận lời mời
            </Button>
            <Button
              variant="ghost"
              onClick={() =>
                update(job.id, (current) => ({
                  ...current,
                  ambiguous: undefined,
                  history: [
                    ...current.history,
                    "Đã xem phản hồi · Giữ nguyên trạng thái",
                  ],
                }))
              }
            >
              Giữ trạng thái
            </Button>
          </div>
        </div>
      )}
    </Disclosure>
  );
}
