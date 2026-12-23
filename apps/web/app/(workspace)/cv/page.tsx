import { requireUser } from "@/lib/auth";
import { FileText } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";
import { PageHeading } from "@/components/page-heading";
import { demoCandidate, demoCv } from "@/lib/demo-data";
import { CvActions } from "./cv-actions";

export const metadata: Metadata = { title: "CV" };

export default async function CvPage() {
  await requireUser();

  return (
    <>
      <PageHeading
        title="Duyệt CV"
        description="Đối chiếu nội dung CV với nguồn hồ sơ và kiểm tra nơi ứng tuyển trước khi duyệt."
      />
      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_18rem] xl:grid-cols-[minmax(0,1fr)_20rem]">
        <article
          className="border-border bg-card text-card-foreground space-y-6 rounded-lg border p-4 sm:p-8 lg:p-12"
          aria-labelledby="preview-heading"
        >
          <header className="border-border space-y-3 border-b pb-6">
            <p className="text-muted-foreground flex items-center gap-2 text-sm">
              <FileText aria-hidden="true" className="size-4" /> Bản xem trước
            </p>
            <h2
              id="preview-heading"
              className="text-3xl font-bold tracking-tight"
            >
              {demoCandidate.name}
            </h2>
            <p className="text-muted-foreground">{demoCv.job.title}</p>
          </header>
          <section aria-labelledby="project-heading" className="space-y-2">
            <h3 id="project-heading" className="text-xl font-semibold">
              Dự án
            </h3>
            <p className="font-medium">Taskboard</p>
            <p className="max-w-xl text-sm/6">
              Xây dựng giao diện bảng công việc và bộ lọc theo trạng thái bằng
              React và TypeScript.
            </p>
            <Link
              href={`/profile#${demoCv.evidence.id}`}
              className="text-muted-foreground inline-flex min-h-11 items-center rounded-sm text-sm underline underline-offset-4 hover:text-foreground"
            >
              Xem trích dẫn từ {demoCv.evidence.source}
            </Link>
          </section>
          <section
            aria-labelledby="education-heading"
            className="border-border space-y-2 border-t pt-5"
          >
            <h3 id="education-heading" className="text-xl font-semibold">
              Học vấn
            </h3>
            <p className="text-sm/6">
              Sinh viên năm cuối ngành Công nghệ thông tin.
            </p>
          </section>
        </article>
        <CvActions />
      </div>
    </>
  );
}
