import { requireUser } from "@/lib/auth";
import {
  ArrowDownRight,
  ArrowRight,
  BriefcaseBusiness,
  Check,
  ClipboardCheck,
  FileText,
  ScanLine,
} from "lucide-react";
import Link from "next/link";
import { PageHeading } from "@/components/page-heading";
import { StatusLabel } from "@/components/status-label";
import { Button } from "@/components/ui/button";
import { demoCv, demoFacts, demoJobs } from "@/lib/demo-data";

export default async function OverviewPage() {
  await requireUser();

  const confirmedCount = demoFacts.filter((fact) => fact.confirmed).length;

  return (
    <>
      <PageHeading
        title="Tổng quan"
        description="Chuẩn bị hồ sơ, tìm việc và tạo CV theo từng vị trí ứng tuyển."
      />

      <section
        aria-labelledby="continue-heading"
        className="bg-muted grid gap-6 rounded-lg p-4 sm:p-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-8 lg:px-8 lg:py-6"
      >
        <div className="flex flex-col items-start gap-4 self-center">
          <span className="bg-accent text-accent-foreground grid size-10 place-items-center rounded-lg">
            <ScanLine aria-hidden="true" className="size-5" />
          </span>
          <div className="space-y-2">
            <h2
              id="continue-heading"
              className="text-2xl font-bold tracking-tight"
            >
              Hoàn thiện hồ sơ ứng tuyển
            </h2>
            <p className="text-muted-foreground max-w-sm text-pretty text-sm/6">
              Kiểm tra phần việc của bạn trong dự án nhóm để CV phản ánh đúng
              kinh nghiệm.
            </p>
          </div>
          <Button asChild>
            <Link href="/profile">
              Xem hồ sơ <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>

        <div className="bg-card rounded-lg px-4 py-3 sm:px-5">
          <h3 className="pt-2 pb-3 text-sm font-semibold">Tiến độ hồ sơ mẫu</h3>
          <ol className="divide-border divide-y">
            <li className="flex items-center gap-3 py-3 text-sm">
              <Check
                aria-hidden="true"
                className="text-success-foreground size-4 shrink-0"
              />
              <span className="min-w-0 flex-1 font-semibold">
                Tài liệu nguồn
              </span>
              <span className="text-muted-foreground text-right text-xs">
                {new Set(demoFacts.map((fact) => fact.source)).size} tài liệu
              </span>
            </li>
            <li className="flex items-center gap-3 py-3 text-sm">
              <ClipboardCheck
                aria-hidden="true"
                className="text-accent-foreground size-4 shrink-0"
              />
              <span className="min-w-0 flex-1 font-semibold">
                Xác nhận thông tin
              </span>
              <StatusLabel tone="warning">
                {confirmedCount}/{demoFacts.length} mục
              </StatusLabel>
            </li>
            <li className="flex items-center gap-3 py-3 text-sm">
              <FileText
                aria-hidden="true"
                className="text-muted-foreground size-4 shrink-0"
              />
              <span className="min-w-0 flex-1 font-semibold">Duyệt CV</span>
              <span className="text-muted-foreground text-right text-xs">
                1 CV mẫu
              </span>
            </li>
          </ol>
        </div>
      </section>

      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <section aria-labelledby="jobs-heading" className="min-w-0 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-1">
            <h2 id="jobs-heading" className="text-xl font-semibold">
              Việc làm mẫu
            </h2>
            <Button asChild variant="ghost" className="-mr-2 px-2">
              <Link href="/jobs">
                Tất cả việc làm <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
          <ul className="border-border divide-border divide-y border-y">
            {demoJobs.slice(0, 2).map((job) => (
              <li key={job.id}>
                <Link
                  href={`/jobs#${job.id}`}
                  className="hover:bg-muted flex items-center gap-3 px-2 py-3.5 sm:px-3"
                >
                  <span className="bg-muted text-muted-foreground grid size-9 shrink-0 place-items-center rounded-lg">
                    <BriefcaseBusiness aria-hidden="true" className="size-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold">
                      {job.title}
                    </span>
                    <span className="text-muted-foreground mt-1 block text-xs">
                      {job.company}, {job.location}
                    </span>
                  </span>
                  <ArrowDownRight
                    aria-hidden="true"
                    className="text-muted-foreground size-4 shrink-0"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="cv-heading" className="min-w-0 space-y-3">
          <div className="flex min-h-11 items-center">
            <h2 id="cv-heading" className="text-xl font-semibold">
              CV gần đây
            </h2>
          </div>
          <Link
            href="/cv"
            className="border-border hover:bg-muted flex flex-wrap items-start gap-3 rounded-lg border p-4"
          >
            <span className="bg-muted text-muted-foreground grid size-9 shrink-0 place-items-center rounded-lg">
              <FileText aria-hidden="true" className="size-4" />
            </span>
            <span className="min-w-0 flex-1 space-y-1">
              <span className="block text-sm font-semibold">
                {demoCv.job.title}
              </span>
              <span className="text-muted-foreground block text-xs">
                {demoCv.job.company}, phiên bản {demoCv.revision}
              </span>
            </span>
            <ArrowRight
              aria-hidden="true"
              className="text-muted-foreground ml-auto size-4 shrink-0 self-center"
            />
          </Link>
        </section>
      </div>
    </>
  );
}
