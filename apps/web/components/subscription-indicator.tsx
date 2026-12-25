"use client";

import * as Popover from "@radix-ui/react-popover";
import { ArrowRight } from "@/components/ui/icons";
import Link from "next/link";
import { subscriptionPlans } from "@/lib/subscription-plans";
import { cn } from "@/lib/utils";

export function SubscriptionIndicator({
  plan,
  remainingCredits,
  creditLimit,
  isDesktop,
  onNavigate,
}: {
  plan: keyof typeof subscriptionPlans;
  remainingCredits: number;
  creditLimit: number;
  isDesktop: boolean;
  onNavigate: () => void;
}) {
  const { label, color } = subscriptionPlans[plan];
  const limit = Math.max(creditLimit, 0);
  const credits = Math.min(Math.max(remainingCredits, 0), limit);
  const scale = Math.max(limit, 1);
  const percent = (credits / scale) * 100;

  return (
    <Popover.Root>
      <Popover.Trigger
        aria-label="Mức sử dụng credit"
        title={`Gói ${label}, còn ${credits}/${limit} credit`}
        className="group hover:bg-sidebar-hover data-[state=open]:bg-muted grid size-(--icon-button-size) cursor-pointer place-items-center rounded-lg p-2.5"
      >
        <span
          aria-hidden="true"
          className="size-6 rounded-full p-px"
          style={{
            backgroundImage: `conic-gradient(var(--muted-foreground) ${percent}%, var(--border) 0)`,
          }}
        >
          <span className="bg-sidebar group-hover:bg-sidebar-hover group-data-[state=open]:bg-muted grid size-full place-items-center rounded-full">
            <span className={cn("size-2 rotate-45 rounded-[1px]", color)} />
          </span>
        </span>
      </Popover.Trigger>
      <Popover.Content
        aria-label="Mức sử dụng credit"
        side={isDesktop ? "right" : "top"}
        align="end"
        sideOffset={8}
        collisionPadding={8}
        className="border-border bg-popover text-popover-foreground z-30 w-56 max-h-(--radix-popover-content-available-height) max-w-(--radix-popover-content-available-width) overflow-y-auto rounded-lg border p-(--row-padding) shadow-md"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-1">
          <h2 className="text-sm font-semibold">Mức sử dụng</h2>
          <span className="text-muted-foreground text-xs">Gói {label}</span>
        </div>
        <dl className="space-y-(--field-gap) py-(--row-padding) text-sm">
          <div className="flex justify-between gap-2">
            <dt className="text-muted-foreground">Credit còn lại</dt>
            <dd className="font-semibold tabular-nums">
              {credits}/{limit}
            </dd>
          </div>
          <div className="flex justify-between gap-2">
            <dt className="text-muted-foreground">Credit đã dùng</dt>
            <dd className="tabular-nums">{limit - credits}</dd>
          </div>
        </dl>
        <div className="border-border border-t pt-2.5">
          <Popover.Close asChild>
            <Link
              href="/settings/usage"
              onNavigate={onNavigate}
              className="hover:text-accent-foreground flex min-h-(--control-height) items-center justify-between gap-2 rounded-sm text-sm font-medium underline-offset-4 hover:underline"
            >
              Xem mức sử dụng{" "}
              <ArrowRight aria-hidden="true" className="shrink-0" />
            </Link>
          </Popover.Close>
        </div>
      </Popover.Content>
    </Popover.Root>
  );
}
