import { requireUser } from "@/lib/auth";
import type { Metadata } from "next";
import Link from "next/link";
import { PageHeading } from "@/components/page-heading";
import { demoCandidate } from "@/lib/demo-data";
import { subscriptionPlans } from "@/lib/subscription-plans";
import { AccountActivity } from "./account-activity";
import { AccountEditor, AccountPassword } from "./account-editor";
import { ConnectedServices } from "./connected-services";

export const metadata: Metadata = { title: "Tài khoản" };

export default async function AccountSettingsPage() {
  const user = await requireUser();
  const { subscription } = demoCandidate;

  return (
    <div className="max-w-3xl space-y-(--workspace-gap)">
      <PageHeading title="Tài khoản" />
      <div className="@container space-y-(--section-gap)">
        <AccountEditor key={user.id} user={user} />
        <AccountActivity now={Date.now()} />
      </div>
      <ConnectedServices />
      <section
        aria-labelledby="settings-heading"
        className="space-y-(--component-gap)"
      >
        <h2 id="settings-heading" className="text-xl font-semibold">
          Cài đặt tài khoản
        </h2>
        <div className="workspace-panel workspace-rows text-sm">
          <dl className="divide-border divide-y">
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-(--row-padding)">
              <dt className="setting-heading">Kết nối và quyền</dt>
              <dd>
                <Link
                  href="/settings/automation"
                  className="inline-flex min-h-(--control-height) items-center rounded-sm text-sm underline underline-offset-4"
                >
                  Tự động hóa
                </Link>
              </dd>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-(--row-padding)">
              <dt className="setting-heading">Gói mẫu</dt>
              <dd>
                <Link
                  href="/settings/billing"
                  className="inline-flex min-h-(--control-height) items-center rounded-sm text-sm underline underline-offset-4"
                >
                  {subscriptionPlans[subscription.plan].label}
                </Link>
              </dd>
            </div>
          </dl>
          <AccountPassword />
        </div>
      </section>
    </div>
  );
}
