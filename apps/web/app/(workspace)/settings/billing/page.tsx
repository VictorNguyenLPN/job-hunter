import { requireUser } from "@/lib/auth";
import type { Metadata } from "next";
import { PageHeading } from "@/components/page-heading";
import { StatusLabel } from "@/components/status-label";
import { demoCandidate } from "@/lib/demo-data";
import { subscriptionPlans } from "@/lib/subscription-plans";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Thanh toán" };

export default async function BillingSettingsPage() {
  await requireUser();

  return (
    <div className="max-w-3xl space-y-(--workspace-gap)">
      <PageHeading title="Thanh toán" />
      <section
        aria-labelledby="plans-heading"
        className="space-y-(--component-gap)"
      >
        <h2 id="plans-heading" className="text-xl font-semibold">
          Gói đăng ký
        </h2>
        <ul className="workspace-panel workspace-rows">
          {Object.entries(subscriptionPlans).map(([id, { label, color }]) => (
            <li
              key={id}
              className="flex min-h-[calc(var(--control-height)+0.25rem)] flex-wrap items-center gap-3 py-(--row-padding)"
            >
              <span
                aria-hidden="true"
                className={cn("ml-1 size-2.5 rotate-45 rounded-[1px]", color)}
              />
              <span className="setting-heading flex-1 text-sm">{label}</span>
              {id === demoCandidate.subscription.plan && (
                <StatusLabel tone="success">Đang sử dụng</StatusLabel>
              )}
            </li>
          ))}
        </ul>
        <p className="text-muted-foreground text-sm">
          Thay đổi gói và thanh toán chưa khả dụng trong bản mẫu.
        </p>
      </section>
      <section
        aria-labelledby="invoices-heading"
        className="space-y-(--component-gap)"
      >
        <h2 id="invoices-heading" className="text-xl font-semibold">
          Hóa đơn
        </h2>
        <p className="workspace-panel text-muted-foreground p-(--panel-padding) text-sm">
          Chưa có hóa đơn.
        </p>
      </section>
    </div>
  );
}
