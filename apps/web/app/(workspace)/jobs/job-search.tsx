"use client";

import {
  BriefcaseBusiness,
  Globe,
  Search,
  Settings2,
  Play,
  Pause,
  EyeOff,
  Eye,
  RotateCcw,
  ArrowUpRight,
  RefreshCw,
} from "lucide-react";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { DemoRow } from "@/components/demo-row";
import { Disclosure } from "@/components/ui/disclosure";
import { useDemo } from "@/components/demo-workspace";
import { IconButton } from "@/components/ui/icon-button";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { demoJobs } from "@/lib/demo-data";
import { createApplication, searchText } from "@/lib/demo-workflow";

const sources = [
  ["TopCV", "2 trang · 1 tin mới"],
  ["VietnamWorks", "3 trang · 1 tin mới"],
  ["LinkedIn Jobs", "2 trang · 1 tin cập nhật"],
  ["Indeed", "1 trang · 0 tin mới"],
  ["Trang tuyển dụng", "1 trang · 1 tin mới"],
  ["Facebook", "Cần cấp quyền"],
  ["Threads", "Gián đoạn tại trang 2"],
];

function Discovery() {
  const { settings, setSettings, rows, setRows, facts } = useDemo();
  const [result, setResult] = useState("");
  const preferences = [
    settings.paused ? "Đã tạm dừng" : "Đang bật",
    settings.role,
    settings.location || "Mọi địa điểm",
  ].join(" · ");
  function scan() {
    const found = demoJobs.filter(
      (job) =>
        !rows.some((row) => row.job.id === job.id) &&
        searchText(job.title).includes(searchText(settings.role)) &&
        searchText(job.location).includes(searchText(settings.location)) &&
        (settings.level === "Tất cả" || job.type === settings.level) &&
        (settings.arrangement === "Tất cả" ||
          settings.arrangement === "Tại văn phòng") &&
        !settings.exclusions
          .split(",")
          .some(
            (term) =>
              term.trim() && searchText(job.title).includes(searchText(term)),
          ),
    );
    setRows([...found.map((job) => createApplication(job, facts)), ...rows]);
    setResult(
      "Đã quét các nguồn mẫu. Có " +
        found.length +
        " tin mới. Threads chưa hoàn tất.",
    );
  }
  return (
    <section
      className="space-y-(--cell-padding)"
      aria-labelledby="discovery-title"
    >
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0 space-y-1">
          <h2 className="text-xl font-semibold" id="discovery-title">
            Tìm việc định kỳ
          </h2>
          <p
            className="text-muted-foreground truncate text-sm"
            title={preferences}
          >
            {preferences}
          </p>
        </div>
        <div className="flex shrink-0 items-center">
          <IconButton
            icon={settings.paused ? Play : Pause}
            label={settings.paused ? "Tiếp tục" : "Tạm dừng"}
            onClick={() =>
              setSettings({ ...settings, paused: !settings.paused })
            }
          />
          <Button asChild variant="ghost" size="icon">
            <Link
              aria-label="Tùy chọn"
              title="Tùy chọn tìm việc"
              href="/settings/automation"
            >
              <Settings2 aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
      <div className="workspace-panel workspace-rows">
        <Disclosure title="Nguồn tìm việc" icon={Globe}>
          <p className="text-muted-foreground text-sm">
            Lần quét mẫu gần nhất 24/12/2026 · 08:30
          </p>
          <dl className="divide-border divide-y">
            {sources.map(([source, coverage]) => (
              <div
                key={source}
                className="flex items-baseline justify-between gap-2 py-(--row-padding) text-sm"
              >
                <dt className="shrink-0 font-medium">{source}</dt>
                <dd className="text-muted-foreground text-right">{coverage}</dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-wrap items-center gap-3">
            <IconButton
              label="Quét nguồn mẫu"
              icon={RefreshCw}
              variant="outline"
              disabled={settings.paused}
              onClick={scan}
            />
            <p role="status" className="text-muted-foreground text-sm">
              {result}
            </p>
          </div>
        </Disclosure>
      </div>
    </section>
  );
}

export function JobSearch() {
  const { rows, update, facts } = useDemo();
  const [filters, setFilters] = useState({ role: "", location: "" });
  const [dismissed, setDismissed] = useState(false);
  const results = rows.filter(
    ({ job, ...row }) =>
      row.dismissed === dismissed &&
      searchText(job.title).includes(filters.role) &&
      searchText(job.location).includes(filters.location),
  );
  function filterJobs(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setFilters({
      role: searchText(String(data.get("role"))),
      location: searchText(String(data.get("location"))),
    });
  }
  return (
    <div className="space-y-(--workspace-gap)">
      <form
        onSubmit={filterJobs}
        aria-label="Lọc việc làm mẫu"
        className="workspace-panel grid grid-cols-[minmax(0,1fr)_auto] items-end gap-(--row-padding) p-(--panel-padding) sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto]"
      >
        <div className="col-span-2 min-w-0 space-y-(--field-gap) sm:col-span-1">
          <Label htmlFor="role">Vị trí</Label>
          <Input id="role" name="role" type="search" placeholder="Frontend" />
        </div>
        <div className="min-w-0 space-y-(--field-gap)">
          <Label htmlFor="location">Địa điểm</Label>
          <Input
            id="location"
            name="location"
            type="search"
            placeholder="Hà Nội"
          />
        </div>
        <IconButton
          label="Tìm việc làm"
          icon={Search}
          variant="default"
          type="submit"
        />
      </form>
      <section
        aria-labelledby="results-heading"
        className="space-y-(--cell-padding)"
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <h2 id="results-heading" className="text-xl font-semibold">
              {dismissed ? "Tin đã bỏ qua" : "Kết quả"}
            </h2>
            <p role="status" className="text-muted-foreground text-sm">
              {results.length} tin
            </p>
          </div>
          <IconButton
            icon={dismissed ? Eye : EyeOff}
            label={dismissed ? "Xem tin đang theo dõi" : "Xem tin đã bỏ qua"}
            aria-pressed={dismissed}
            onClick={() => setDismissed(!dismissed)}
          />
        </div>
        {!results.length ? (
          <p className="workspace-panel text-muted-foreground p-(--panel-padding) text-sm">
            {dismissed
              ? "Không có tin đã bỏ qua."
              : "Chưa có việc làm phù hợp. Hãy đổi bộ lọc hoặc dán mô tả công việc."}
          </p>
        ) : (
          <div className="workspace-panel workspace-rows">
            {results.map((row) => {
              const { job } = row;
              const match = facts.find(
                (f) => f.confirmed && job.evidence.includes(f.id),
              );
              return (
                <DemoRow
                  key={job.id}
                  id={job.id}
                  icon={BriefcaseBusiness}
                  title={job.title}
                  subtitle={job.company + " · " + job.location}
                  status={
                    <span className="text-muted-foreground text-xs">
                      {job.type}
                    </span>
                  }
                >
                  <p className="max-w-2xl text-sm/6 whitespace-pre-wrap break-words">
                    {job.description}
                  </p>
                  <p className="text-muted-foreground text-sm">
                    Hạn nộp {job.deadline || "chưa rõ"} · {job.channel}
                  </p>
                  {job.url && (
                    <a
                      className="inline-flex min-h-(--control-height) items-center text-sm break-all underline underline-offset-4"
                      target="_blank"
                      rel="noreferrer"
                      href={job.url}
                    >
                      {job.source}{" "}
                      <ArrowUpRight
                        className="ml-1 size-4"
                        aria-hidden="true"
                      />
                    </a>
                  )}
                  <dl className="space-y-3 text-sm break-words">
                    <div>
                      <dt className="font-medium">Bắt buộc · {job.required}</dt>
                      <dd className="text-muted-foreground">
                        {match ? (
                          <Link
                            className="underline underline-offset-4"
                            href={"/profile#" + match.id}
                          >
                            Đáp ứng · {match.title}
                          </Link>
                        ) : (
                          "Chưa có bằng chứng"
                        )}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-medium">Ưu tiên · {job.preferred}</dt>
                      <dd className="text-muted-foreground">
                        {job.preferred === "Kinh nghiệm làm việc nhóm" &&
                        facts.some((f) => f.id === "team-role" && f.confirmed)
                          ? "Đã xác nhận"
                          : "Cần xác minh"}
                      </dd>
                    </div>
                    {job.question && (
                      <div>
                        <dt className="font-medium">Cần làm rõ</dt>
                        <dd>{job.question}</dd>
                      </div>
                    )}
                  </dl>
                  <div className="flex flex-wrap gap-2">
                    {!dismissed && (
                      <Button asChild variant="outline">
                        <Link href={"/cv?job=" + job.id}>Xem CV</Link>
                      </Button>
                    )}
                    {(dismissed || row.status === "waiting") && (
                      <IconButton
                        label={dismissed ? "Khôi phục" : "Bỏ qua việc làm"}
                        icon={dismissed ? RotateCcw : EyeOff}
                        onClick={() =>
                          update(job.id, (current) => ({
                            ...current,
                            dismissed: !dismissed,
                          }))
                        }
                      />
                    )}
                  </div>
                </DemoRow>
              );
            })}
          </div>
        )}
      </section>
      <Discovery />
    </div>
  );
}
