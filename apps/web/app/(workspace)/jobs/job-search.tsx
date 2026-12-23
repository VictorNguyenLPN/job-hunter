"use client";

import { BriefcaseBusiness, ChevronDown, Search } from "lucide-react";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { StatusLabel } from "@/components/status-label";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { demoCv, demoJobs } from "@/lib/demo-data";

function searchText(value: string) {
  return value
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replaceAll("đ", "d");
}

export function JobSearch() {
  const [filters, setFilters] = useState({ role: "", location: "" });
  const [showAnalysisNotice, setShowAnalysisNotice] = useState(false);
  const results = demoJobs.filter(
    (job) =>
      searchText(job.title).includes(filters.role) &&
      searchText(job.location).includes(filters.location),
  );

  function filterJobs(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setFilters({
      role: searchText(String(form.get("role") ?? "")),
      location: searchText(String(form.get("location") ?? "")),
    });
  }

  return (
    <div className="space-y-8">
      <form
        onSubmit={filterJobs}
        aria-label="Lọc việc làm mẫu"
        className="bg-muted grid items-end gap-4 rounded-lg p-4 sm:p-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto]"
      >
        <div className="space-y-2">
          <Label htmlFor="role">Vị trí</Label>
          <Input
            id="role"
            name="role"
            type="search"
            placeholder="Ví dụ: Frontend"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="location">Địa điểm</Label>
          <Input
            id="location"
            name="location"
            type="search"
            placeholder="Ví dụ: Hà Nội"
          />
        </div>
        <Button type="submit">
          <Search aria-hidden="true" /> Tìm việc làm
        </Button>
      </form>

      <section aria-labelledby="results-heading" className="space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <h2 id="results-heading" className="text-xl font-semibold">
            Kết quả tìm kiếm
          </h2>
          <p role="status" className="text-muted-foreground text-sm">
            {results.length} việc làm mẫu
          </p>
        </div>
        {results.length ? (
          <div className="divide-border border-border divide-y border-y">
            {results.map((job) => (
              <details key={job.id} id={job.id} className="group scroll-mt-4">
                <summary className="hover:bg-muted flex min-h-16 cursor-pointer list-none flex-wrap items-center gap-3 px-3 py-3 [&::-webkit-details-marker]:hidden">
                  <BriefcaseBusiness
                    aria-hidden="true"
                    className="text-muted-foreground size-5 shrink-0"
                  />
                  <span className="min-w-0 flex-1 basis-32 space-y-1">
                    <span className="block text-sm font-semibold">
                      {job.title}
                    </span>
                    <span className="text-muted-foreground block text-xs">
                      {job.company}, {job.location}
                    </span>
                  </span>
                  <StatusLabel>{job.type}</StatusLabel>
                  <ChevronDown
                    aria-hidden="true"
                    className="text-muted-foreground size-4 shrink-0 group-open:rotate-180"
                  />
                </summary>
                <div className="space-y-3 px-3 pt-1 pb-4 sm:pl-11">
                  <p className="text-muted-foreground max-w-2xl text-sm/6">
                    {job.description}
                  </p>
                  {job.id === demoCv.job.id && (
                    <Button asChild variant="outline">
                      <Link href="/cv">Xem CV mẫu</Link>
                    </Button>
                  )}
                </div>
              </details>
            ))}
          </div>
        ) : (
          <p className="bg-muted text-muted-foreground rounded-lg p-4 text-sm sm:p-6">
            Chưa có việc làm mẫu phù hợp. Hãy đổi bộ lọc hoặc dán mô tả công
            việc bên dưới.
          </p>
        )}
      </section>

      <details className="border-border group rounded-lg border">
        <summary className="hover:bg-muted flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 rounded-lg px-4 py-3 text-sm font-semibold [&::-webkit-details-marker]:hidden">
          Dán mô tả công việc
          <ChevronDown
            aria-hidden="true"
            className="text-muted-foreground size-4 shrink-0 group-open:rotate-180"
          />
        </summary>
        <form
          className="space-y-3 px-4 pt-2 pb-4"
          onSubmit={(event) => {
            event.preventDefault();
            setShowAnalysisNotice(true);
          }}
        >
          <Label htmlFor="description">Mô tả công việc</Label>
          <Textarea
            id="description"
            required
            placeholder="Dán nội dung tin tuyển dụng vào đây."
          />
          <Button type="submit" variant="outline">
            Phân tích mô tả
          </Button>
          <p role="status" className="text-muted-foreground text-sm">
            {showAnalysisNotice &&
              "Phân tích mô tả chưa khả dụng trong bản mẫu."}
          </p>
        </form>
      </details>
    </div>
  );
}
