import { BriefcaseBusiness } from "lucide-react";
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
            className="size-11 p-0 min-[390px]:w-auto min-[390px]:px-4"
          >
            <Link href="/jobs" title="Tìm việc làm" aria-label="Tìm việc làm">
              <BriefcaseBusiness aria-hidden="true" />
              <span className="hidden min-[390px]:inline">Tìm việc làm</span>
            </Link>
          </Button>
        }
      />
      <ApplicationTable />
    </>
  );
}
