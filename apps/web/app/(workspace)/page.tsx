import { BriefcaseBusiness } from "@/components/ui/icons";
import Link from "next/link";
import { PageHeading } from "@/components/page-heading";
import { Button } from "@/components/ui/button";
import { requireUser } from "@/lib/auth";
import { ApplicationTable } from "./application-table";

export default async function OverviewPage() {
  await requireUser();
  return (
    <>
      <PageHeading
        title="Tổng quan"
        action={
          <Button
            asChild
            className="size-(--icon-button-size) p-0 @sm:w-auto @sm:px-(--button-padding)"
          >
            <Link href="/jobs" title="Tìm việc làm" aria-label="Tìm việc làm">
              <BriefcaseBusiness aria-hidden="true" />
              <span className="hidden @sm:inline">Tìm việc làm</span>
            </Link>
          </Button>
        }
      />
      <ApplicationTable />
    </>
  );
}
