import { requireUser } from "@/lib/auth";
import type { Metadata } from "next";
import Link from "next/link";
import { DefaultAvatar } from "@/components/default-avatar";
import { PageHeading } from "@/components/page-heading";
import { demoCandidate } from "@/lib/demo-data";
import { subscriptionPlans } from "@/lib/subscription-plans";

export const metadata: Metadata = { title: "Tài khoản" };

export default async function AccountSettingsPage() {
  const { id, name, email } = await requireUser();
  const { subscription } = demoCandidate;

  return (
    <div className="max-w-3xl space-y-8">
      <PageHeading title="Tài khoản" />
      <div className="border-border rounded-lg border">
        <div className="border-border flex items-center gap-3 border-b p-4 sm:p-6">
          <DefaultAvatar accountId={id} />
          <span className="min-w-0 text-lg font-semibold break-words">
            {name}
          </span>
        </div>
        <dl className="divide-border divide-y px-4 sm:px-6">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-4">
            <dt className="font-semibold">Địa chỉ email</dt>
            <dd className="text-muted-foreground min-w-0 wrap-anywhere">
              {email}
            </dd>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-3">
            <dt className="font-semibold">Kết nối và quyền</dt>
            <dd>
              <Link
                href="/settings/automation"
                className="inline-flex min-h-11 items-center rounded-sm text-sm underline underline-offset-4"
              >
                Tự động hóa
              </Link>
            </dd>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-3">
            <dt className="font-semibold">Gói mẫu</dt>
            <dd>
              <Link
                href="/settings/billing"
                className="inline-flex min-h-11 items-center rounded-sm text-sm underline underline-offset-4"
              >
                {subscriptionPlans[subscription.plan].label}
              </Link>
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
