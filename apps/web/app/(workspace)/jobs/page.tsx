import { requireUser } from "@/lib/auth";
import type { Metadata } from "next";
import { PageHeading } from "@/components/page-heading";
import { JobSearch } from "./job-search";
import { JobImport } from "./job-import";

export const metadata: Metadata = { title: "Việc làm" };

export default async function JobsPage() {
  await requireUser();

  return (
    <>
      <PageHeading title="Việc làm" action={<JobImport />} />
      <JobSearch />
    </>
  );
}
