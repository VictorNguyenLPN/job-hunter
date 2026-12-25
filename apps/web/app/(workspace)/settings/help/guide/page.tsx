import { requireUser } from "@/lib/auth";
import type { Metadata } from "next";
import Link from "next/link";
import { PageHeading } from "@/components/page-heading";
import { guideSteps } from "../content";

export const metadata: Metadata = { title: "Hướng dẫn sử dụng" };

export default async function HelpGuidePage() {
  await requireUser();

  return (
    <div className="max-w-3xl space-y-(--workspace-gap)">
      <PageHeading
        title="Hướng dẫn sử dụng"
        description="Thử quy trình từ hồ sơ đến duyệt CV trong Job Hunter."
      />
      <ol className="workspace-panel workspace-rows list-decimal pl-[calc(var(--panel-padding)+1.25rem)]">
        {guideSteps.map(({ href, label, title, description }) => (
          <li
            key={href}
            className="space-y-1 py-(--cell-padding) pl-1 marker:text-sm marker:text-muted-foreground"
          >
            <h2 className="text-base font-medium">{title}</h2>
            <p className="text-muted-foreground text-sm text-pretty">
              {description}
            </p>
            <Link
              href={href}
              className="inline-flex min-h-(--control-height) items-center rounded-sm text-sm font-semibold underline underline-offset-4"
            >
              {label}
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
