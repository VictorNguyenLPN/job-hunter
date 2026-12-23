import { requireUser } from "@/lib/auth";
import type { Metadata } from "next";
import { PageHeading } from "@/components/page-heading";
import { JobSearch } from "./job-search";

export const metadata: Metadata = { title: "Việc làm" };

export default async function JobsPage() {
  await requireUser();

  return (
    <>
      <PageHeading
        title="Việc làm"
        description="Lọc danh sách mẫu theo vị trí và địa điểm, hoặc dán mô tả công việc."
      />
      <JobSearch />
    </>
  );
}
