"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ClipboardPaste,
  FileText,
  Link2,
  ListChecks,
  RotateCcw,
} from "@/components/ui/icons";
import { Dialog } from "@/components/ui/dialog";
import { Disclosure } from "@/components/ui/disclosure";
import { TextPreview } from "@/components/ui/text-preview";
import { IconButton } from "@/components/ui/icon-button";
import { useDemo } from "@/components/demo-workspace";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { loadAgentPreferences } from "@/lib/agent-preferences";
import { categoryForTitle } from "@/lib/job-categories";
import {
  channels,
  createApplication,
  importJobs,
  jobUrl,
} from "@/lib/demo-workflow";

export function JobImport() {
  const { rows, setRows, facts } = useDemo();
  const [outcomes, setOutcomes] = useState<
    ReturnType<typeof importJobs>["outcomes"]
  >([]);
  const [manualUrl, setManualUrl] = useState("");
  const [notice, setNotice] = useState("");
  const [linkError, setLinkError] = useState("");
  const manual = useRef<HTMLDialogElement>(null);
  const bulk = useRef<HTMLDialogElement>(null);
  const links = useRef<HTMLTextAreaElement>(null);

  function addLinks(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = importJobs(
      rows,
      links.current!.value,
      facts,
      loadAgentPreferences().model,
    );
    setLinkError(result.outcomes.length ? "" : "Nhập ít nhất một liên kết.");
    setOutcomes(result.outcomes);
    setRows(result.applications);
  }
  function addJob(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const read = (key: string) => String(form.get(key) ?? "").trim();
    const url = read("url");
    if (url && !jobUrl(url)) {
      setNotice("Vui lòng nhập liên kết HTTP hoặc HTTPS.");
      return;
    }
    const previous = rows.find(
      (row) => url && jobUrl(row.job.url) === jobUrl(url),
    );
    if (previous) {
      setNotice(
        "Việc làm này đã có trong danh sách. Mở đơn hiện có để xem bản nháp.",
      );
      return;
    }
    const title = read("title");
    if (!title || !read("company") || !read("description")) {
      setNotice("Nhập vị trí, công ty và mô tả công việc.");
      return;
    }
    const fact = facts.find((f) => f.id === read("evidence"));
    const id = crypto.randomUUID();
    const row = createApplication(
      {
        id,
        title,
        category: categoryForTitle(title),
        company: read("company"),
        location: read("location") || "Chưa rõ",
        description: read("description"),
        source: url ? "Liên kết đã nhập" : "Nhập thủ công",
        url,
        deadline: "",
        type: "Tự nhập",
        channel: read("channel"),
        destination: read("destination"),
        required: read("required") || "Cần xác minh yêu cầu",
        evidence: fact ? [fact.id] : [],
        preferred: read("preferred") || "Chưa rõ",
        question: read("question") || undefined,
      },
      facts,
      loadAgentPreferences().model,
    );
    setRows([row, ...rows]);
    if (url)
      setOutcomes(
        outcomes.map((item) =>
          jobUrl(item.url) === jobUrl(url)
            ? { ...item, id, result: "Đã nhập" }
            : item,
        ),
      );
    setNotice("Đã thêm việc làm vào Tổng quan.");
    event.currentTarget.reset();
    setManualUrl("");
  }
  return (
    <div className="flex items-center gap-2">
      <Button
        variant="outline"
        aria-label="Nhập liên kết"
        title="Nhập liên kết"
        className="size-(--icon-button-size) p-0 @4xl:w-auto @4xl:px-(--button-padding)"
        onClick={() => bulk.current?.showModal()}
      >
        <Link2 aria-hidden="true" />
        <span className="hidden @4xl:inline">Nhập liên kết</span>
      </Button>
      <Button
        variant="outline"
        aria-label="Dán mô tả công việc"
        title="Dán mô tả công việc"
        className="size-(--icon-button-size) p-0 @4xl:w-auto @4xl:px-(--button-padding)"
        onClick={() => manual.current?.showModal()}
      >
        <ClipboardPaste aria-hidden="true" />
        <span className="hidden @4xl:inline">Dán mô tả công việc</span>
      </Button>
      <Dialog dialogRef={bulk} title="Nhập liên kết">
        <form className="space-y-(--row-padding)" onSubmit={addLinks}>
          <Label htmlFor="links">Liên kết tin tuyển dụng</Label>
          <Textarea
            id="links"
            ref={links}
            required
            aria-invalid={!!linkError}
            aria-describedby="link-help"
            placeholder={
              "https://example.com/jobs/104\nhttps://example.com/jobs/105"
            }
          />
          <p className="text-muted-foreground text-sm" id="link-help">
            Tách bằng dấu chấm phẩy hoặc xuống dòng. Thử liên kết mẫu 104 và
            105.
          </p>
          {linkError && (
            <p role="alert" className="text-destructive text-sm">
              {linkError}
            </p>
          )}
          <Button type="submit">Nhập việc làm</Button>
        </form>
        {outcomes.length > 0 && (
          <ul
            className="divide-border border-border mt-(--cell-padding) divide-y border-t"
            aria-label="Kết quả nhập"
          >
            {outcomes.map(({ url, id, result }, i) => (
              <li key={i} className="space-y-1 py-(--row-padding) text-sm">
                <TextPreview>
                  <span
                    className="min-w-0 flex-1 wrap-anywhere group-not-open:truncate"
                    title={url}
                  >
                    {url}
                  </span>
                </TextPreview>
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={
                      result === "Liên kết không hợp lệ"
                        ? "text-destructive"
                        : "text-muted-foreground"
                    }
                  >
                    {result}
                  </span>
                  {id ? (
                    <Button asChild variant="ghost" size="icon">
                      <Link
                        href={"/cv?job=" + id}
                        aria-label="Xem CV"
                        title="Xem CV"
                      >
                        <FileText aria-hidden="true" />
                      </Link>
                    </Button>
                  ) : (
                    result === "Cần mô tả" && (
                      <Button
                        variant="outline"
                        onClick={() => {
                          setManualUrl(url);
                          setNotice("");
                          bulk.current?.close();
                          manual.current?.showModal();
                          manual.current!.querySelector("input")?.focus();
                        }}
                      >
                        Bổ sung mô tả
                      </Button>
                    )
                  )}
                  {!id && result !== "Đã đóng" && (
                    <IconButton
                      label="Thử lại"
                      icon={RotateCcw}
                      onClick={() => {
                        links.current!.value = url;
                        links.current!.focus();
                      }}
                    />
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </Dialog>
      <Dialog dialogRef={manual} title="Dán mô tả công việc">
        <form className="space-y-(--cell-padding)" onSubmit={addJob}>
          <div className="grid gap-(--row-padding) sm:grid-cols-2">
            <div className="space-y-(--field-gap)">
              <Label htmlFor="job-title">Vị trí</Label>
              <Input id="job-title" name="title" required maxLength={120} />
            </div>
            <div className="space-y-(--field-gap)">
              <Label htmlFor="company">Công ty</Label>
              <Input id="company" name="company" required maxLength={120} />
            </div>
          </div>
          <div className="space-y-(--field-gap)">
            <Label htmlFor="job-location">Địa điểm</Label>
            <Input id="job-location" name="location" maxLength={100} />
          </div>
          <div className="space-y-(--field-gap)">
            <Label htmlFor="description">Mô tả công việc</Label>
            <Textarea
              id="description"
              name="description"
              required
              maxLength={5000}
            />
          </div>
          <div className="border-border border-y">
            <Disclosure title="Yêu cầu và nơi nhận" icon={ListChecks}>
              <div className="space-y-(--field-gap)">
                <Label htmlFor="url">Link gốc</Label>
                <Input
                  id="url"
                  name="url"
                  type="url"
                  value={manualUrl}
                  onInvalid={(event) => {
                    const details = event.currentTarget.closest("details");
                    if (details) details.open = true;
                  }}
                  onChange={(event) => setManualUrl(event.target.value)}
                />
              </div>
              <div className="space-y-(--field-gap)">
                <Label htmlFor="required">Yêu cầu bắt buộc</Label>
                <Input
                  id="required"
                  name="required"
                  placeholder="Ví dụ: React hoặc Vue"
                />
              </div>
              <div className="space-y-(--field-gap)">
                <Label htmlFor="evidence">
                  Thông tin hồ sơ đáp ứng yêu cầu
                </Label>
                <Select id="evidence" name="evidence">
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
              <div className="space-y-(--field-gap)">
                <Label htmlFor="preferred">Yêu cầu ưu tiên</Label>
                <Input id="preferred" name="preferred" />
              </div>
              <div className="space-y-(--field-gap)">
                <Label htmlFor="question">Câu hỏi của nhà tuyển dụng</Label>
                <Input id="question" name="question" />
              </div>
              <div className="space-y-(--field-gap)">
                <Label htmlFor="channel">Kênh nộp</Label>
                <Select id="channel" name="channel">
                  {channels.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </Select>
              </div>
              <div className="space-y-(--field-gap)">
                <Label htmlFor="destination">
                  Email hoặc liên kết nhận hồ sơ
                </Label>
                <Input id="destination" name="destination" />
              </div>
            </Disclosure>
          </div>
          <Button type="submit">Tạo bản nháp</Button>
          {notice && (
            <p role="status" className="text-sm">
              {notice}{" "}
              <Link className="underline underline-offset-4" href="/">
                Xem đơn
              </Link>
            </p>
          )}
        </form>
      </Dialog>
    </div>
  );
}
