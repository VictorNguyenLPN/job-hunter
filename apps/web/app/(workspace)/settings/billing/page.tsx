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
    <div className="max-w-3xl space-y-8">
      <PageHeading
        title="Thanh toán"
        description="Xem gói hiện tại và hóa đơn của tài khoản mẫu."
      />
      <section aria-labelledby="plans-heading" className="space-y-4">
        <h2 id="plans-heading" className="text-xl font-semibold">
          Gói đăng ký
        </h2>
        <ul className="divide-border border-border divide-y border-y">
          {Object.entries(subscriptionPlans).map(([id, { label, color }]) => (
            <li
              key={id}
              className="flex min-h-12 flex-wrap items-center gap-3 py-2.5"
            >
              <span
                aria-hidden="true"
                className={cn("ml-1 size-2.5 rotate-45 rounded-[1px]", color)}
              />
              <span className="flex-1 font-semibold">{label}</span>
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
      <section aria-labelledby="invoices-heading" className="space-y-3">
        <h2 id="invoices-heading" className="text-xl font-semibold">
          Hóa đơn
        </h2>
        <p className="bg-muted text-muted-foreground rounded-lg p-4 text-sm">
          Chưa có hóa đơn.
        </p>
      </section>
    </div>
  );
}
