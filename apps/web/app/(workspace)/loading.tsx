"use client";

import { usePathname } from "next/navigation";
import { PageHeading } from "@/components/page-heading";
import {
  Line,
  LoadingContent,
  Skeleton,
  SkeletonButton,
  SkeletonText,
} from "@/components/ui/skeleton";
import { demoJobs } from "@/lib/demo-data";
import { createApplication } from "@/lib/demo-workflow";
import { SettingsSkeleton } from "./settings/settings-skeleton";

function Applications() {
  const columns =
    "grid items-center grid-cols-[var(--icon-button-size)_minmax(0,1fr)_var(--icon-button-size)] @3xl:grid-cols-[var(--icon-button-size)_31%_16%_20%_1fr_calc(2*var(--icon-button-size)+0.5rem)]";
  return (
    <>
      <PageHeading
        title="Tổng quan"
        action={
          <Skeleton className="size-(--icon-button-size) rounded-lg @sm:w-36" />
        }
      />
      <div className="space-y-(--component-gap)">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 flex-wrap items-baseline gap-x-3 gap-y-1">
            <p className="text-xl font-semibold whitespace-nowrap">
              <SkeletonText>Đơn ứng tuyển</SkeletonText>
              <span className="sm:hidden">
                <SkeletonText> (5)</SkeletonText>
              </span>
            </p>
            <p className="text-sm">
              <span className="hidden sm:inline">
                <SkeletonText>5 đơn · </SkeletonText>
              </span>
              <SkeletonText>1 sẵn sàng duyệt</SkeletonText>
            </p>
          </div>
          <div className="flex w-full items-center gap-2 sm:w-auto">
            <Skeleton className="h-(--button-height) flex-1 rounded-lg sm:w-64" />
            <Skeleton className="size-(--button-height) rounded-lg" />
          </div>
        </div>
        <div className="workspace-panel @container">
          <div
            className={
              columns +
              " bg-muted/60 h-(--icon-button-size) rounded-t-lg text-xs"
            }
          >
            <div className="grid size-(--icon-button-size) place-items-center">
              <Skeleton className="size-4" />
            </div>
            <Line className="ml-(--row-padding) w-16" />
            <Line className="ml-(--row-padding) hidden w-6 @3xl:flex" />
            <Line className="ml-(--row-padding) hidden w-16 @3xl:flex" />
            <Line className="ml-(--row-padding) hidden w-20 @3xl:flex" />
            <Line className="mx-auto hidden w-14 @3xl:flex" />
          </div>
          {[0, 1, 2, 3, 4].map((row) => (
            <div
              key={row}
              className={
                columns +
                " border-border gap-y-1 border-t py-(--row-padding) text-sm @max-3xl:items-start @3xl:py-0"
              }
            >
              <div className="grid size-(--icon-button-size) place-items-center">
                <Skeleton className="size-4" />
              </div>
              <div className="space-y-1 px-(--row-padding) @3xl:py-(--cell-padding)">
                <Line className={row % 2 ? "w-4/5" : "w-2/3"} />
                <Line className="w-1/2 text-xs" />
              </div>
              <Line className="ml-(--row-padding) hidden w-10 @3xl:flex" />
              <div className="col-start-2 px-(--row-padding) @3xl:col-start-auto">
                <span className="inline-flex items-center gap-2 font-medium">
                  <Skeleton className="size-(--icon-size) rounded-full" />
                  <SkeletonText>Chờ duyệt</SkeletonText>
                </span>
              </div>
              <Line
                className={
                  row === 2
                    ? "col-start-2 mx-(--row-padding) w-24 @3xl:col-start-auto"
                    : "ml-(--row-padding) hidden w-4 @3xl:flex"
                }
              />
              <div className="col-start-3 row-span-2 row-start-1 flex flex-col items-center justify-center @3xl:col-start-auto @3xl:row-span-1 @3xl:flex-row">
                <div className="grid size-(--icon-button-size) place-items-center">
                  <Skeleton className="size-(--icon-size)" />
                </div>
                <div className="grid size-(--icon-button-size) place-items-center">
                  <Skeleton className="size-(--icon-size)" />
                </div>
              </div>
            </div>
          ))}
        </div>
        <Line className="w-60 text-xs" />
      </div>
    </>
  );
}

function Rows({
  count,
  evidence = false,
}: {
  count: number;
  evidence?: boolean;
}) {
  return (
    <div className="workspace-panel workspace-rows">
      {Array.from({ length: count }, (_, row) => (
        <div
          key={row}
          className="flex min-h-(--control-height) items-center gap-(--field-gap) py-(--row-padding) sm:gap-(--control-padding)"
        >
          <Skeleton
            className={
              evidence
                ? "size-(--row-icon-size) rounded-lg"
                : "hidden size-(--row-icon-size) rounded-lg sm:block"
            }
          />
          <div className="grid min-w-0 flex-1 grid-cols-[minmax(0,1fr)_auto] items-center gap-x-2 gap-y-1 sm:gap-x-3">
            <Line
              className={
                "col-span-2 text-sm sm:col-span-1 " +
                (row % 2 ? "w-3/4 sm:w-2/5" : "w-2/3 sm:w-1/3")
              }
            />
            <Line className="w-3/4 text-xs sm:w-1/4" />
            <span className="col-start-2 row-start-2 whitespace-nowrap sm:row-span-2 sm:row-start-1">
              {evidence ? (
                <span className="inline-flex items-center gap-2 text-sm font-medium">
                  <Skeleton className="size-(--icon-size)" />
                  <SkeletonText>Đã xác nhận</SkeletonText>
                </span>
              ) : (
                <span className="text-xs">
                  <SkeletonText>
                    {demoJobs[row].arrangement ?? demoJobs[row].type}
                  </SkeletonText>
                </span>
              )}
            </span>
          </div>
          <Skeleton className="size-(--icon-size)" />
        </div>
      ))}
    </div>
  );
}

function DisclosureRows({ count }: { count: number }) {
  return (
    <div className="workspace-panel workspace-rows">
      {Array.from({ length: count }, (_, row) => (
        <div key={row}>
          <div className="flex min-h-(--control-height) items-center gap-(--control-padding) py-(--row-padding)">
            <Skeleton className="size-(--icon-size)" />
            <Line className="w-36 text-sm" />
            <Skeleton className="ml-auto size-(--icon-size)" />
          </div>
        </div>
      ))}
    </div>
  );
}

function Jobs() {
  return (
    <>
      <PageHeading
        title="Việc làm"
        action={
          <div className="flex gap-2">
            <Skeleton className="size-(--icon-button-size) rounded-lg @4xl:w-36" />
            <Skeleton className="size-(--icon-button-size) rounded-lg @4xl:w-48" />
          </div>
        }
      />
      <div className="space-y-(--workspace-gap)">
        <div className="workspace-panel grid grid-cols-[minmax(0,1fr)_auto] items-end gap-(--component-gap) p-(--panel-padding) sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto]">
          <div className="col-span-2 space-y-(--field-gap) sm:col-span-1">
            <Line className="w-12 text-sm" />
            <Skeleton className="h-(--button-height) w-full rounded-lg" />
          </div>
          <div className="space-y-(--field-gap)">
            <Line className="w-16 text-sm" />
            <Skeleton className="h-(--button-height) w-full rounded-lg" />
          </div>
          <Skeleton className="size-(--button-height) rounded-lg" />
        </div>
        <div className="space-y-(--component-gap)">
          <div className="flex h-(--icon-button-size) items-center gap-3">
            <Line className="w-20 text-xl" />
            <Line className="w-10 text-sm" />
            <Skeleton className="ml-auto size-(--icon-size-lg)" />
          </div>
          <Rows count={5} />
        </div>
        <div className="space-y-(--component-gap)">
          <div className="flex items-center gap-2">
            <div className="flex-1 space-y-1">
              <Line className="w-40 text-xl" />
              <Line className="w-44 text-sm" />
            </div>
            <Skeleton className="size-(--icon-size-lg)" />
            <Skeleton className="size-(--icon-size-lg)" />
          </div>
          <DisclosureRows count={1} />
        </div>
      </div>
    </>
  );
}

function Document() {
  return (
    <div className="space-y-(--workspace-gap)">
      <PageHeading title="Tài liệu" />
      <div className="flex items-center gap-(--control-padding)">
        <Skeleton className="size-(--icon-button-size)" />
        <Line className="w-48 flex-1" />
        <Skeleton className="size-(--icon-button-size)" />
      </div>
      <div className="workspace-panel min-h-[65svh] space-y-(--row-padding) p-(--panel-padding)">
        <Line className="w-2/3 text-xl" />
        <Line className="w-full" />
        <Line className="w-4/5" />
      </div>
    </div>
  );
}

function Profile() {
  return (
    <div className="max-w-3xl space-y-(--workspace-gap)">
      <PageHeading title="Hồ sơ" />
      <div className="space-y-(--component-gap)">
        <Line className="w-40 text-xl" />
        <div className="workspace-panel space-y-(--cell-padding) p-(--panel-padding)">
          <div className="space-y-(--field-gap)">
            <Line className="w-20 text-sm" />
            <Skeleton className="h-(--button-height) w-full rounded-lg" />
          </div>
          <div className="space-y-(--field-gap)">
            <Line className="w-16 text-sm" />
            <Skeleton className="h-[calc(var(--control-height)+2.25rem)] w-full rounded-lg" />
          </div>
          <SkeletonButton>Lưu hồ sơ</SkeletonButton>
        </div>
      </div>
      <div className="space-y-(--component-gap)">
        <Line className="w-36 text-xl" />
        <div className="workspace-panel flex flex-wrap items-center justify-between gap-(--row-padding) p-(--panel-padding)">
          <p className="text-sm">
            <SkeletonText>Chưa có tài liệu.</SkeletonText>
          </p>
          <SkeletonButton icon outline>
            Tải tài liệu lên
          </SkeletonButton>
        </div>
      </div>
      <div className="space-y-(--component-gap)">
        <div className="flex h-(--icon-button-size) items-center justify-between">
          <Line className="w-40 text-xl" />
          <Skeleton className="size-(--icon-size-lg)" />
        </div>
        <Rows count={3} evidence />
      </div>
    </div>
  );
}

function Cv() {
  const { draft } = createApplication(demoJobs[0]);
  return (
    <>
      <PageHeading
        title="Duyệt CV"
        toolbar={
          <div className="flex min-w-0 items-center gap-2">
            <Skeleton className="h-(--button-height) w-full rounded-lg @2xl:w-56" />
            <Skeleton className="hidden size-(--button-height) @2xl:block" />
          </div>
        }
      />
      <div className="grid items-start gap-(--component-gap) md:gap-(--section-gap) lg:grid-cols-[minmax(0,1fr)_18rem] lg:grid-rows-[auto_1fr] lg:gap-(--workspace-gap) xl:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="workspace-panel cv-document space-y-4 p-4 sm:space-y-6 sm:p-6 lg:p-8">
          <div className="border-border space-y-2 border-b pb-4">
            <div className="flex items-center justify-between">
              <Line className="w-40 text-2xl sm:text-3xl" />
              <Line className="w-10 text-xs" />
            </div>
            <Line className="w-48" />
            <Line className="w-36 text-sm" />
          </div>
          <div className="space-y-2">
            <Line className="w-60 text-xl" />
            <p className="text-sm/6 whitespace-pre-wrap">
              <SkeletonText>{draft.cv}</SkeletonText>
            </p>
          </div>
        </div>
        <div className="workspace-panel space-y-(--cell-padding) p-(--panel-padding) lg:row-span-2">
          <div className="flex h-(--icon-button-size) items-center gap-3">
            <Line className="mr-auto w-24 text-xl" />
            <Skeleton className="size-(--icon-size-lg)" />
            <Skeleton className="size-(--icon-size-lg)" />
          </div>
          <div className="space-y-1">
            <Line className="w-24" />
            <Line className="w-40 text-sm" />
            <Line className="w-4/5 text-xs" />
          </div>
          <div className="border-border space-y-(--row-padding) border-t pt-(--cell-padding) text-sm">
            <div className="flex items-start gap-2 font-medium">
              <Skeleton className="mt-0.5 size-(--icon-size)" />
              <p>
                <SkeletonText>{draft.subject}</SkeletonText>
              </p>
            </div>
            <p className="whitespace-pre-wrap text-pretty">
              <SkeletonText>{draft.message}</SkeletonText>
            </p>
            <Line className="w-28 text-xs" />
          </div>
          <div className="border-border border-t pt-(--cell-padding)">
            <span className="inline-flex items-center gap-2 text-sm font-medium">
              <Skeleton className="size-(--icon-size)" />
              <SkeletonText>Chờ duyệt</SkeletonText>
            </span>
          </div>
          <p className="text-sm">
            <SkeletonText>
              Mô phỏng gửi sau 15 giây. Có thể hủy trước khi gửi.
            </SkeletonText>
          </p>
          <Skeleton className="mb-(--cell-padding) h-(--button-height) w-full rounded-lg" />
        </div>
        <DisclosureRows count={3} />
      </div>
    </>
  );
}

export default function WorkspaceLoading() {
  const path = usePathname();
  return (
    <LoadingContent>
      {path === "/" ? (
        <Applications />
      ) : path === "/jobs" ? (
        <Jobs />
      ) : path === "/profile" ? (
        <Profile />
      ) : path.startsWith("/profile/") ? (
        <Document />
      ) : path === "/cv" ? (
        <Cv />
      ) : (
        <SettingsSkeleton path={path} />
      )}
    </LoadingContent>
  );
}
