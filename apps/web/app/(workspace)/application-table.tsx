"use client";

import { Fragment, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  ChevronDown,
  CircleAlert,
  FileText,
  History,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { useDemo } from "@/components/demo-workspace";
import { StatusLabel } from "@/components/status-label";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { IconButton } from "@/components/ui/icon-button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { TextPreview } from "@/components/ui/text-preview";
import { demoCandidate } from "@/lib/demo-data";
import {
  approve,
  blocker,
  cancel,
  searchText,
  submission,
  type Application,
} from "@/lib/demo-workflow";

const columns = [
  "Chọn",
  "Việc làm",
  "CV",
  "Nộp hồ sơ",
  "Tuyển dụng",
  "Thao tác",
];
const cell =
  "min-w-0 px-(--row-padding) wrap-anywhere @3xl:table-cell @3xl:py-(--cell-padding) @3xl:align-middle";
const checkbox = "size-4 accent-primary";

function PackagePreview({ row }: { row: Application }) {
  const { draft, job } = row;
  return (
    <details className="group">
      <summary className="inline-flex min-h-(--control-height) cursor-pointer items-center text-sm font-medium underline underline-offset-4">
        Xem hồ sơ bản {draft.revision}
      </summary>
      <div className="space-y-3 text-sm break-words">
        <p className="font-medium">
          {demoCandidate.name} · {job.title}
        </p>
        <p className="whitespace-pre-wrap">{draft.cv}</p>
        <p className="text-muted-foreground">
          Nguồn {draft.evidence.map((f) => f.source).join(", ")}
        </p>
        {draft.channel === "Gmail" && <p>{draft.subject}</p>}
        <p className="whitespace-pre-wrap">{draft.message}</p>
        {job.question && (
          <p>
            {job.question} {draft.answer}
          </p>
        )}
        <p>Đính kèm CV bản {draft.revision} (PDF)</p>
      </div>
    </details>
  );
}

export function ApplicationTable() {
  const { rows, facts, settings, setRows, update } = useDemo();
  const [expanded, setExpanded] = useState<string>();
  const [showFilters, setShowFilters] = useState(false);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [sort, setSort] = useState("recent");
  const [selected, setSelected] = useState<string[]>([]);
  const [reviewed, setReviewed] = useState<string[]>([]);
  const dialog = useRef<HTMLDialogElement>(null);
  const ready = (row: Application) =>
    row.status === "waiting" && !blocker(row, facts);
  const filtered = rows.filter((row) => {
    const { job } = row;
    const match = searchText(
      [job.title, job.company, job.location].join(" "),
    ).includes(searchText(query));
    if (!match) return false;
    if (filter === "dismissed") return row.dismissed;
    if (row.dismissed) return false;
    if (filter === "ready") return ready(row);
    if (filter === "needs")
      return !!blocker(row, facts) && row.status === "waiting";
    return filter === "all" || filter === row.status;
  });
  if (sort === "company")
    filtered.sort((a, b) => a.job.company.localeCompare(b.job.company, "vi"));
  if (sort === "deadline")
    filtered.sort((a, b) =>
      (a.job.deadline || "31/12/9999")
        .split("/")
        .reverse()
        .join("")
        .localeCompare(
          (b.job.deadline || "31/12/9999").split("/").reverse().join(""),
        ),
    );
  const readyCount = filtered.filter(ready).length;
  const chosen = filtered.filter((row) => selected.includes(row.job.id));
  const eligible = chosen.filter(ready);
  const blocked = chosen.filter((row) => !ready(row));

  function confirmBatch() {
    const next = rows.map((row) =>
      eligible.includes(row)
        ? approve(row, facts, settings.connected && settings.sending)
        : row,
    );
    setRows(next);
    setReviewed(eligible.map((row) => row.job.id));
    setSelected([]);
    dialog.current?.close();
  }
  return (
    <section
      aria-labelledby="applications-heading"
      className="space-y-(--cell-padding)"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex min-w-0 flex-wrap items-baseline gap-x-3 gap-y-1">
          <h2
            id="applications-heading"
            className="text-xl font-semibold whitespace-nowrap"
          >
            Đơn ứng tuyển
            <span className="sm:hidden"> ({filtered.length})</span>
          </h2>
          <p role="status" className="text-muted-foreground text-sm">
            <span className="hidden sm:inline">
              {filtered.length} đơn{readyCount > 0 && " · "}
            </span>
            {readyCount > 0 && readyCount + " sẵn sàng duyệt"}
          </p>
        </div>
        <div className="flex w-full items-center gap-2 sm:w-auto">
          <div className="relative min-w-0 flex-1 sm:w-64">
            <Search
              className="text-muted-foreground pointer-events-none absolute top-1/2 left-(--control-padding) size-4 -translate-y-1/2"
              aria-hidden="true"
            />
            <Input
              type="search"
              aria-label="Tìm đơn ứng tuyển"
              placeholder="Vị trí, công ty"
              className="pl-[calc(var(--control-padding)+1.75rem)] text-sm"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setSelected([]);
              }}
            />
          </div>
          <IconButton
            label="Lọc và sắp xếp"
            icon={SlidersHorizontal}
            aria-expanded={showFilters}
            aria-controls="application-filters"
            className={
              showFilters || filter !== "all" || sort !== "recent"
                ? "bg-accent text-accent-foreground"
                : ""
            }
            onClick={() => setShowFilters(!showFilters)}
          />
        </div>
      </div>
      <div
        id="application-filters"
        hidden={!showFilters}
        className="workspace-panel p-(--cell-padding)"
      >
        <div className="grid gap-(--row-padding) sm:grid-cols-2">
          <Select
            aria-label="Lọc trạng thái"
            value={filter}
            onChange={(event) => {
              setFilter(event.target.value);
              setSelected([]);
            }}
          >
            <option value="all">Tất cả trạng thái</option>
            <option value="ready">Sẵn sàng duyệt</option>
            <option value="needs">Cần bổ sung</option>
            <option value="queued">Đã xếp hàng</option>
            <option value="sent">Đã gửi</option>
            <option value="action">Cần thao tác</option>
            <option value="unknown">Chưa xác định kết quả</option>
            <option value="failed">Gửi thất bại</option>
            <option value="dismissed">Đã bỏ qua</option>
          </Select>
          <Select
            aria-label="Sắp xếp đơn"
            value={sort}
            onChange={(event) => setSort(event.target.value)}
          >
            <option value="recent">Mới thêm trước</option>
            <option value="company">Theo công ty</option>
            <option value="deadline">Hạn nộp gần nhất</option>
          </Select>
        </div>
      </div>
      {chosen.length > 0 && (
        <div className="workspace-panel flex flex-wrap items-center justify-between gap-2 p-(--cell-padding)">
          <span className="min-w-0 text-sm">
            {chosen.length} đã chọn · {eligible.length} có thể duyệt
          </span>
          <div className="flex shrink-0 items-center gap-2">
            <IconButton
              label="Bỏ chọn"
              icon={X}
              onClick={() => setSelected([])}
            />
            <Button onClick={() => dialog.current?.showModal()}>
              Xem lựa chọn
            </Button>
          </div>
        </div>
      )}
      {reviewed.length > 0 && (
        <TextPreview>
          <span
            role="status"
            className="min-w-0 flex-1 text-sm wrap-anywhere group-not-open:truncate"
          >
            {rows
              .filter((row) => reviewed.includes(row.job.id))
              .map((row) => row.job.company + " · " + submission[row.status])
              .join(" · ")}
          </span>
        </TextPreview>
      )}
      {filtered.length === 0 ? (
        <div className="workspace-panel space-y-(--row-padding) p-(--panel-padding)">
          <p className="text-muted-foreground text-sm">Không có đơn phù hợp.</p>
          <Button
            variant="outline"
            onClick={() => {
              setQuery("");
              setFilter("all");
            }}
          >
            Xóa bộ lọc
          </Button>
        </div>
      ) : (
        <div className="workspace-panel @container">
          <table
            aria-label="Đơn ứng tuyển"
            className="block w-full text-left text-sm @3xl:table @3xl:table-fixed"
          >
            <thead className="bg-muted/60 text-muted-foreground block rounded-t-lg text-xs @3xl:table-header-group">
              <tr className="flex items-center @3xl:table-row">
                {columns.map((title, index) => (
                  <th
                    key={title}
                    scope="col"
                    className="hidden px-(--row-padding) py-2 font-medium first:w-(--icon-button-size) first:rounded-tl-lg first:p-0 last:w-[calc(2*var(--icon-button-size)+0.5rem)] last:rounded-tr-lg last:text-center @max-3xl:first:block @max-3xl:nth-2:block @3xl:table-cell @3xl:nth-2:w-[31%] @3xl:nth-3:w-[16%] @3xl:nth-4:w-[20%]"
                  >
                    {index === 0 ? (
                      <label className="grid size-(--icon-button-size) cursor-pointer place-items-center">
                        <input
                          type="checkbox"
                          className={checkbox}
                          aria-label="Chọn tất cả đơn đang hiển thị"
                          checked={chosen.length === filtered.length}
                          onChange={(event) =>
                            setSelected(
                              event.target.checked
                                ? filtered.map((row) => row.job.id)
                                : [],
                            )
                          }
                        />
                      </label>
                    ) : index === 1 ? (
                      <>
                        <span className="whitespace-nowrap @3xl:hidden">
                          Chọn tất cả
                        </span>
                        <span className="hidden @3xl:inline">{title}</span>
                      </>
                    ) : (
                      title
                    )}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-border border-border block divide-y border-t @3xl:table-row-group">
              {filtered.map((row) => {
                const { job, draft, status } = row;
                const href = "/cv?job=" + job.id;
                const issue = blocker(row, facts);
                const open = expanded === job.id;
                const subtitle = job.company + " · " + job.location;
                const supported = job.evidence.some((id) =>
                  facts.some((f) => f.id === id && f.confirmed),
                );
                return (
                  <Fragment key={job.id}>
                    <tr className="grid grid-cols-[var(--icon-button-size)_minmax(0,1fr)_var(--icon-button-size)] items-start gap-y-1 py-(--row-padding) @3xl:table-row">
                      <td className="block @3xl:table-cell">
                        <label className="grid size-(--icon-button-size) cursor-pointer place-items-center">
                          <input
                            className={checkbox}
                            type="checkbox"
                            aria-label={
                              "Chọn " + job.company + " · " + job.title
                            }
                            checked={selected.includes(job.id)}
                            onChange={(event) =>
                              setSelected(
                                event.target.checked
                                  ? [...selected, job.id]
                                  : selected.filter((id) => id !== job.id),
                              )
                            }
                          />
                        </label>
                      </td>
                      <th scope="row" className={cell + " font-normal"}>
                        <Link
                          href={href}
                          title={job.title}
                          className={
                            "hover:underline block font-medium underline-offset-4 " +
                            (open ? "" : "truncate")
                          }
                        >
                          {job.title}
                        </Link>
                        <p
                          title={subtitle}
                          className={
                            "text-muted-foreground mt-1 text-xs " +
                            (open ? "" : "truncate")
                          }
                        >
                          {subtitle}
                        </p>
                      </th>
                      <td
                        className={
                          cell +
                          " col-start-2 " +
                          (row.dismissed || (issue && status === "waiting")
                            ? ""
                            : "hidden")
                        }
                      >
                        {row.dismissed ? (
                          "Đã bỏ qua"
                        ) : issue && status === "waiting" ? (
                          <StatusLabel tone="warning">Cần bổ sung</StatusLabel>
                        ) : (
                          <span className="text-muted-foreground text-sm">
                            Bản {draft.revision}
                          </span>
                        )}
                      </td>
                      <td
                        className={
                          cell +
                          " col-start-2 " +
                          (status === "waiting" && issue ? "hidden" : "")
                        }
                      >
                        <StatusLabel
                          tone={
                            status === "sent"
                              ? "success"
                              : status === "failed"
                                ? "error"
                                : status === "unknown" || status === "action"
                                  ? "warning"
                                  : "neutral"
                          }
                        >
                          {submission[status]}
                        </StatusLabel>
                        {status === "queued" && (
                          <IconButton
                            icon={X}
                            label="Hủy gửi"
                            onClick={() => update(job.id, cancel)}
                          />
                        )}
                      </td>
                      <td
                        className={
                          cell +
                          " col-start-2 " +
                          (row.response ? "" : "hidden")
                        }
                      >
                        {row.response ? (
                          <Link
                            href={href + "#history"}
                            className="inline-flex items-center gap-2 font-medium underline underline-offset-4"
                          >
                            {row.response.status}
                            {row.ambiguous && (
                              <span
                                title="Cần xem lại"
                                className="text-warning-foreground"
                              >
                                <CircleAlert
                                  className="size-4"
                                  aria-hidden="true"
                                />
                                <span className="sr-only">Cần xem lại</span>
                              </span>
                            )}
                          </Link>
                        ) : (
                          <span
                            className="text-muted-foreground"
                            aria-label="Chưa có phản hồi"
                          >
                            —
                          </span>
                        )}
                      </td>
                      <td className="col-start-3 row-start-1 row-span-2 @3xl:table-cell @3xl:align-middle">
                        <div className="flex flex-col items-center justify-center @3xl:flex-row">
                          <Button asChild variant="ghost" size="icon">
                            <Link
                              href={href}
                              aria-label={"Xem CV · " + job.company}
                              title="Xem CV"
                            >
                              <FileText aria-hidden="true" />
                            </Link>
                          </Button>
                          <IconButton
                            label={"Chi tiết · " + job.company}
                            aria-expanded={open}
                            icon={ChevronDown}
                            className={
                              open ? "bg-muted [&_svg]:rotate-180" : ""
                            }
                            onClick={() =>
                              setExpanded(open ? undefined : job.id)
                            }
                          />
                        </div>
                      </td>
                    </tr>
                    {open && (
                      <tr className="block @3xl:table-row">
                        <td colSpan={6} className="block @3xl:table-cell">
                          <div className="bg-muted/50 space-y-(--row-padding) p-(--panel-padding)">
                            <dl className="grid gap-4 text-sm break-words sm:grid-cols-2 @3xl:grid-cols-3">
                              <div className="space-y-1">
                                <dt className="text-muted-foreground text-xs">
                                  Nguồn và hạn nộp
                                </dt>
                                <dd>
                                  {job.url ? (
                                    <a
                                      href={job.url}
                                      target="_blank"
                                      rel="noreferrer"
                                      className="inline-flex items-center gap-1 underline underline-offset-4"
                                    >
                                      {job.source}
                                      <ArrowUpRight
                                        aria-hidden="true"
                                        className="size-4"
                                      />
                                    </a>
                                  ) : (
                                    job.source
                                  )}{" "}
                                  · {job.deadline || "Chưa rõ"}
                                </dd>
                              </div>
                              <div className="space-y-1">
                                <dt className="text-muted-foreground text-xs">
                                  Mức phù hợp
                                </dt>
                                <dd>
                                  {job.required} ·{" "}
                                  {supported
                                    ? "Đã có bằng chứng"
                                    : "Chưa có bằng chứng"}
                                </dd>
                              </div>
                              <div className="space-y-1">
                                <dt className="text-muted-foreground text-xs">
                                  Bản {draft.revision} · {row.updated}
                                </dt>
                                <dd>
                                  {row.dismissed
                                    ? "Đã bỏ qua"
                                    : issue && status === "waiting"
                                      ? issue
                                      : "Đã chuẩn bị"}
                                </dd>
                              </div>
                              <div className="space-y-1">
                                <dt className="text-muted-foreground text-xs">
                                  Nơi nhận · {draft.channel}
                                </dt>
                                <dd>
                                  {draft.destination || "Chưa có nơi nhận"}
                                </dd>
                              </div>
                              {draft.channel === "Gmail" && (
                                <div className="space-y-1">
                                  <dt className="text-muted-foreground text-xs">
                                    Tài khoản gửi
                                  </dt>
                                  <dd>{demoCandidate.email}</dd>
                                </div>
                              )}
                              <div className="space-y-1">
                                <dt className="text-muted-foreground text-xs">
                                  Tuyển dụng
                                </dt>
                                <dd>
                                  {row.response
                                    ? row.response.status +
                                      " · " +
                                      row.response.time +
                                      " · Gmail"
                                    : "Chưa có phản hồi"}
                                </dd>
                              </div>
                            </dl>
                            <div className="flex flex-wrap items-center gap-2">
                              <Button asChild variant="outline">
                                <Link href={href}>
                                  {issue && status === "waiting"
                                    ? "Bổ sung hồ sơ"
                                    : "Xem CV"}
                                </Link>
                              </Button>
                              <Button asChild variant="ghost" size="icon">
                                <Link
                                  href={href + "#history"}
                                  aria-label="Lịch sử ứng tuyển"
                                  title="Lịch sử ứng tuyển"
                                >
                                  <History aria-hidden="true" />
                                </Link>
                              </Button>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
      <p className="text-muted-foreground text-xs">
        Dữ liệu mẫu sẽ đặt lại khi tải lại trang.
      </p>
      <Dialog dialogRef={dialog} title="Duyệt đơn đã chọn">
        <p className="text-muted-foreground text-sm">
          Kiểm tra từng hồ sơ và nơi nhận. Bản mẫu chỉ mô phỏng việc gửi.
        </p>
        {[
          { title: "Có thể duyệt", items: eligible },
          { title: "Chưa thể duyệt", items: blocked },
        ].map(({ title, items }) => {
          return (
            items.length > 0 && (
              <section key={title} className="mt-4 space-y-2">
                <h3 className="font-semibold">
                  {title} ({items.length})
                </h3>
                <ul className="divide-border border-border divide-y border-y">
                  {items.map((row) => (
                    <li
                      key={row.job.id}
                      className="space-y-1 py-3 text-sm break-words"
                    >
                      <p className="font-medium">
                        {row.job.company} · {row.job.title}
                      </p>
                      <p>
                        {row.draft.channel} · {row.draft.destination}
                      </p>
                      {row.draft.channel === "Gmail" && (
                        <p className="text-muted-foreground">
                          Từ {demoCandidate.email}
                        </p>
                      )}
                      {ready(row) ? (
                        <PackagePreview row={row} />
                      ) : (
                        <p className="text-muted-foreground">
                          {row.status === "waiting"
                            ? blocker(row, facts)
                            : submission[row.status]}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              </section>
            )
          );
        })}
        <div className="mt-6 flex flex-wrap justify-end gap-2">
          <Button variant="outline" onClick={() => dialog.current?.close()}>
            Quay lại
          </Button>
          <Button disabled={!eligible.length} onClick={confirmBatch}>
            Duyệt và nộp ({eligible.length})
          </Button>
        </div>
      </Dialog>
    </section>
  );
}
