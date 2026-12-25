import { requireUser } from "@/lib/auth";
import { Pencil } from "@/components/ui/icons";
import type { Metadata } from "next";
import Link from "next/link";
import { DefaultAvatar } from "@/components/default-avatar";
import { PageHeading } from "@/components/page-heading";
import { Button } from "@/components/ui/button";
import { demoCandidate } from "@/lib/demo-data";
import { subscriptionPlans } from "@/lib/subscription-plans";
import { AccountActivity } from "./account-activity";
import { ConnectedServices } from "./connected-services";

export const metadata: Metadata = { title: "Tài khoản" };

export default async function AccountSettingsPage() {
  const { id, name, email } = await requireUser();
  const { subscription } = demoCandidate;

  return (
    <div className="max-w-3xl space-y-(--workspace-gap)">
      <PageHeading title="Tài khoản" />
      <div className="@container space-y-(--section-gap)">
        <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1">
          <DefaultAvatar
            accountId={id}
            className="row-span-2 size-11 @sm:size-14"
          />
          <p className="text-base font-semibold wrap-anywhere @xs:text-xl">
            {name}
          </p>
          <Button
            asChild
            variant="outline"
            className="@xs:row-span-2 @max-lg:size-(--icon-button-size) @max-lg:p-0"
          >
            <Link
              href="/profile?edit=1"
              aria-label="Chỉnh sửa hồ sơ"
              title="Chỉnh sửa hồ sơ"
            >
              <Pencil aria-hidden="true" />
              <span className="hidden @lg:inline">Chỉnh sửa hồ sơ</span>
            </Link>
          </Button>
          <p className="text-muted-foreground col-start-2 text-sm wrap-anywhere @max-xs:col-span-2">
            {email}
          </p>
        </div>
        <AccountActivity now={Date.now()} />
      </div>
      <ConnectedServices />
      <section
        aria-labelledby="settings-heading"
        className="space-y-(--cell-padding)"
      >
        <h2 id="settings-heading" className="text-xl font-semibold">
          Cài đặt tài khoản
        </h2>
        <dl className="workspace-panel workspace-rows text-sm">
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
      </section>
    </div>
  );
}
