import { requireUser } from "@/lib/auth";
import type { Metadata } from "next";
import Link from "next/link";
import { PageHeading } from "@/components/page-heading";
import { Button } from "@/components/ui/button";
import { demoCandidate } from "@/lib/demo-data";

export const metadata: Metadata = { title: "Mức sử dụng" };

export default async function UsageSettingsPage() {
  await requireUser();

  const { remainingCredits, creditLimit } = demoCandidate.subscription;
  const usedCredits = creditLimit - remainingCredits;

  return (
    <div className="max-w-3xl space-y-(--workspace-gap)">
      <PageHeading title="Mức sử dụng" />
      <section
        aria-labelledby="credit-balance"
        className="space-y-(--component-gap)"
      >
        <h2 id="credit-balance" className="text-xl font-semibold">
          Số dư credit
        </h2>
        <div className="workspace-panel space-y-(--cell-padding) p-(--panel-padding)">
          <dl className="grid grid-cols-3 gap-2 sm:gap-4">
            <div>
              <dt className="text-muted-foreground text-sm">Còn lại</dt>
              <dd className="text-2xl font-semibold tabular-nums">
                {remainingCredits}
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground text-sm">Đã dùng</dt>
              <dd className="text-2xl font-semibold tabular-nums">
                {usedCredits}
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground text-sm">Hạn mức</dt>
              <dd className="text-2xl font-semibold tabular-nums">
                {creditLimit}
              </dd>
            </div>
          </dl>
          <div
            role="meter"
            aria-label="Credit còn lại"
            aria-valuemin={0}
            aria-valuemax={creditLimit}
            aria-valuenow={remainingCredits}
            className="bg-muted h-1.5 overflow-hidden rounded-full"
          >
            <div
              className="bg-muted-foreground h-full rounded-full"
              style={{ width: `${(remainingCredits / creditLimit) * 100}%` }}
            />
          </div>
          <Button asChild variant="outline">
            <Link href="/settings/billing">Xem gói hiện tại</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
