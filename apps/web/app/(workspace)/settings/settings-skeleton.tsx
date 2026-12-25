import { PageHeading } from "@/components/page-heading";
import { appearanceOptions } from "../../../../../assets/brand/appearance";
import {
  Line,
  Skeleton,
  SkeletonButton,
  SkeletonText,
} from "@/components/ui/skeleton";
import { demoCandidate } from "@/lib/demo-data";
import { permissionDescriptions } from "./automation/automation";
import { agentDescriptions } from "./developer/agent-settings";
import { guideSteps, policySections } from "./help/content";
import { HelpPanel } from "./help/help-panel";
import { activityLabels } from "./account/account-activity";
import { appearanceDescriptions } from "./appearance/appearance-settings";

function Developer() {
  return (
    <>
      <PageHeading title="Nhà phát triển" />
      <div className="workspace-panel workspace-rows @container">
        {[agentDescriptions.model, agentDescriptions.search].map(
          (description) => (
            <div key={description} className="settings-field">
              <div className="min-w-0 space-y-1 text-sm">
                <Line className="w-36" />
                <p className="text-pretty">
                  <SkeletonText>{description}</SkeletonText>
                </p>
              </div>
              <Skeleton className="h-(--button-height) w-full rounded-lg" />
            </div>
          ),
        )}
        <div className="space-y-(--row-padding) py-(--cell-padding)">
          <p className="text-sm text-pretty">
            <SkeletonText>{agentDescriptions.note}</SkeletonText>
          </p>
          <Skeleton className="h-(--control-height) w-32 rounded-lg" />
        </div>
      </div>
    </>
  );
}

function Automation() {
  return (
    <>
      <PageHeading
        title="Tự động hóa"
        description="Cài đặt mẫu được lưu trong phiên của tab này."
      />
      <div className="space-y-(--component-gap)">
        <Line className="w-40 text-xl" />
        <div className="workspace-panel workspace-rows @container">
          <PermissionRow
            label="Tự động tìm việc"
            description={permissionDescriptions.search}
          />
          {[0, 1, 2, 3, 4].map((row) => (
            <div key={row} className="settings-field">
              <Line className="w-36 text-sm" />
              <Skeleton className="h-(--button-height) w-full rounded-lg" />
            </div>
          ))}
          <div className="py-(--cell-padding)">
            <Skeleton className="h-(--control-height) w-32 rounded-lg" />
          </div>
        </div>
      </div>
      <div className="space-y-(--component-gap)">
        <Line className="w-60 text-xl" />
        <div className="workspace-panel workspace-rows">
          <div className="flex flex-wrap items-center justify-between gap-2 py-(--cell-padding)">
            <div className="min-w-0 space-y-1 text-sm wrap-anywhere">
              <p className="setting-heading">
                <SkeletonText>Gmail · Đã kết nối</SkeletonText>
              </p>
              <p>
                <SkeletonText>{demoCandidate.email}</SkeletonText>
              </p>
            </div>
            <SkeletonButton outline>Ngắt kết nối</SkeletonButton>
          </div>
          <PermissionRow
            label="Gửi hồ sơ đã duyệt"
            description={permissionDescriptions.send}
          />
          <PermissionRow
            label="Theo dõi phản hồi"
            description={permissionDescriptions.track}
          />
          <PermissionRow
            label="Tự động nộp không cần duyệt"
            description={permissionDescriptions.approval}
          />
        </div>
      </div>
    </>
  );
}

function PermissionRow({
  label,
  description,
}: {
  label: string;
  description: string;
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-(--cell-padding)">
      <div className="space-y-1 text-sm">
        <p className="setting-heading">
          <SkeletonText>{label}</SkeletonText>
        </p>
        <p className="text-pretty">
          <SkeletonText>{description}</SkeletonText>
        </p>
      </div>
      <Skeleton className="h-(--switch-height) w-(--icon-button-size) rounded-full" />
    </div>
  );
}

function AppearanceSelect({
  label,
  description,
}: {
  label: string;
  description?: keyof typeof appearanceDescriptions;
}) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_clamp(9.5rem,55%,14rem)] items-center gap-x-(--field-gap) gap-y-1 @sm:gap-x-(--cell-padding)">
      <p className="setting-heading text-sm text-balance">
        <SkeletonText>{label}</SkeletonText>
      </p>
      <Skeleton className="col-start-2 row-start-1 h-(--control-height) w-full rounded-lg @md:row-span-2" />
      {description && (
        <p
          data-description={description}
          className="col-span-2 row-start-2 text-sm text-pretty @md:col-span-1"
        >
          <SkeletonText>{appearanceDescriptions[description]}</SkeletonText>
        </p>
      )}
    </div>
  );
}

function Appearance() {
  return (
    <div className="space-y-(--section-gap)">
      <PageHeading title="Giao diện" />
      <div className="space-y-(--workspace-gap)">
        <div className="space-y-(--cell-padding)">
          <Line className="w-20 text-xl" />
          <div className="workspace-panel workspace-rows @container">
            <div className="grid grid-cols-4 gap-(--field-gap) py-(--cell-padding) @sm:grid-cols-[1.5fr_repeat(3,minmax(0,1fr))] @sm:gap-x-(--cell-padding)">
              <p className="setting-heading row-span-2 self-center text-sm text-balance">
                <SkeletonText>Chế độ hiển thị</SkeletonText>
              </p>
              {appearanceOptions.theme.map(({ id, label }) => (
                <div
                  key={id}
                  className="row-span-2 grid min-w-0 grid-rows-subgrid"
                >
                  <Skeleton className="h-[calc(var(--control-height)+0.875rem)] w-full rounded-lg sm:h-[calc(var(--control-height)+2.375rem)]" />
                  <div className="flex min-h-8 items-center justify-center text-center text-xs text-balance @lg:text-sm">
                    <SkeletonText>{label}</SkeletonText>
                  </div>
                </div>
              ))}
            </div>
            <div className="space-y-(--row-padding) py-(--cell-padding)">
              <div className="space-y-(--field-gap)">
                <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
                  <p className="setting-heading text-sm">
                    <SkeletonText>Bảng màu</SkeletonText>
                  </p>
                  <div className="skeleton flex h-(--control-height) items-center rounded-lg p-1 text-sm font-medium whitespace-nowrap">
                    {appearanceOptions.paletteMode.map(({ id, label }) => (
                      <span
                        key={id}
                        className="px-2 text-transparent @sm:px-(--control-padding)"
                      >
                        {label}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="grid w-fit grid-cols-5 @xl:grid-cols-10">
                  {appearanceOptions.palette.map(({ id }) => (
                    <div
                      key={id}
                      className="grid size-(--icon-button-size) place-items-center"
                    >
                      <Skeleton className="size-7 rounded-full" />
                    </div>
                  ))}
                </div>
              </div>
              <Skeleton className="h-[calc(8rem+2*var(--cell-padding))] w-full rounded-lg @xl:h-[calc(10rem+2*var(--cell-padding))]" />
            </div>
          </div>
        </div>
        <div className="space-y-(--cell-padding)">
          <Line className="w-48 text-xl" />
          <div className="workspace-panel workspace-rows @container">
            <div className="py-(--cell-padding)">
              <AppearanceSelect label="Ngôn ngữ hệ thống" />
            </div>
            <div className="space-y-(--row-padding) py-(--cell-padding)">
              <AppearanceSelect label="Phông chữ" description="font" />
              <Skeleton className="h-(--preview-height) w-full rounded-lg @xl:h-[calc(var(--preview-height)+1rem)]" />
            </div>
            {[0, 1].map((index) => (
              <div
                key={index}
                className="space-y-(--row-padding) py-(--cell-padding)"
              >
                <div>
                  <Line className="mb-1 w-32 text-sm" />
                  <div className="flex h-(--control-height) items-center">
                    <Skeleton className="h-1 w-full" />
                  </div>
                  <div className="flex items-baseline justify-between">
                    <Line
                      className={index === 0 ? "w-3 text-xs" : "w-3 text-base"}
                    />
                    <Line className="w-12 text-xs" />
                    <Line
                      className={index === 0 ? "w-3 text-xl" : "w-3 text-base"}
                    />
                  </div>
                </div>
                <Skeleton className="h-(--preview-height) w-full rounded-lg @xl:h-[calc(var(--preview-height)+1rem)]" />
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-(--cell-padding)">
          <Line className="w-40 text-xl" />
          <div className="workspace-panel workspace-rows @container">
            <div className="space-y-(--row-padding) py-(--cell-padding)">
              <AppearanceSelect label="Mật độ hiển thị" description="density" />
              <div className="bg-muted/60 @container rounded-lg border border-transparent p-(--control-padding) @sm:p-(--cell-padding)">
                <div className="workspace-panel mx-auto max-w-md divide-y divide-(--border)">
                  {[0, 1, 2].map((row) => (
                    <div
                      key={row}
                      className="flex min-h-(--control-height) items-center gap-(--control-padding) p-(--row-padding)"
                    >
                      <Skeleton className="size-(--row-icon-size) rounded-lg" />
                      <Skeleton className="h-4 w-1/2" />
                      <Skeleton className="ml-auto h-4 w-10" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="space-y-(--row-padding) py-(--cell-padding)">
              <AppearanceSelect label="Hiệu ứng" />
              <AppearanceSelect label="Ưu tiên" description="motionPriority" />
              <Skeleton className="h-(--preview-height) w-full rounded-lg @xl:h-[calc(var(--preview-height)+1rem)]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Account() {
  return (
    <>
      <PageHeading title="Tài khoản" />
      <div className="@container space-y-(--section-gap)">
        <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1">
          <Skeleton className="row-span-2 size-11 rounded-full @sm:size-14" />
          <Line className="w-40 text-base @xs:text-xl" />
          <Skeleton className="size-(--icon-button-size) rounded-lg @lg:row-span-2 @lg:h-(--button-height) @lg:w-44" />
          <p className="col-start-2 text-sm wrap-anywhere @max-lg:col-span-2">
            <SkeletonText>{demoCandidate.email}</SkeletonText>
          </p>
        </div>
        <div className="space-y-(--component-gap)">
          <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
            <p className="text-xl font-semibold text-balance">
              <SkeletonText>Hoạt động trong năm qua</SkeletonText>
            </p>
            <p className="text-xs">
              <SkeletonText>Dữ liệu mẫu</SkeletonText>
            </p>
          </div>
          <div className="grid grid-cols-6 gap-2 @2xl:grid-cols-5">
            {Object.values(activityLabels).map((label, index) => (
              <div
                key={label}
                className={`bg-muted/60 space-y-1 rounded-lg p-(--field-gap) @sm:p-(--control-padding) @2xl:col-span-1 ${index < 2 ? "col-span-3" : "col-span-2"}`}
              >
                <Line className="w-10 @sm:text-lg" />
                <p className="text-xs text-balance">
                  <SkeletonText>{label}</SkeletonText>
                </p>
              </div>
            ))}
          </div>
          <div className="space-y-3">
            <div className="pt-6">
              <Skeleton className="skeleton-calendar [--weeks:27] @xl:[--weeks:53] @xl:[--calendar-gap:3px]" />
            </div>
            <div className="pt-6 @xl:hidden">
              <Skeleton className="skeleton-calendar [--weeks:27]" />
            </div>
            <div className="flex flex-wrap justify-between gap-2">
              <Line className="w-40 text-xs" />
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }, (_, index) => (
                  <Skeleton key={index} className="size-3 rounded-[2px]" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="space-y-(--component-gap)">
        <Line className="w-44 text-xl" />
        <div className="workspace-panel flex flex-col gap-2 p-(--panel-padding)">
          <Line className="w-40 text-sm" />
          <div className="flex h-(--icon-button-size) items-center gap-[calc(var(--icon-button-size)-1.75rem)]">
            {[0, 1, 2, 3].map((index) => (
              <Skeleton key={index} className="size-8 rounded-full" />
            ))}
          </div>
        </div>
      </div>
      <div className="space-y-(--component-gap)">
        <Line className="w-40 text-xl" />
        <div className="workspace-panel workspace-rows">
          {[0, 1].map((row) => (
            <div
              key={row}
              className="flex items-center justify-between py-(--row-padding)"
            >
              <Line className="w-28 text-sm" />
              <div className="flex h-(--control-height) items-center">
                <Line className="w-24 text-sm" />
              </div>
            </div>
          ))}
          <div className="py-(--row-padding)">
            <div className="flex min-h-(--control-height) items-center gap-(--control-padding) text-sm">
              <Skeleton className="size-(--icon-size)" />
              <SkeletonText>Đổi mật khẩu</SkeletonText>
              <Skeleton className="ml-auto size-(--icon-size)" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function Usage() {
  return (
    <>
      <PageHeading title="Mức sử dụng" />
      <div className="space-y-(--component-gap)">
        <Line className="w-28 text-xl" />
        <div className="workspace-panel space-y-(--cell-padding) p-(--panel-padding)">
          <div className="grid grid-cols-3 gap-2 sm:gap-4">
            {[0, 1, 2].map((column) => (
              <div key={column}>
                <Line className="w-16 text-sm" />
                <Line className="w-8 text-2xl" />
              </div>
            ))}
          </div>
          <Skeleton className="h-1.5 w-full rounded-full" />
          <SkeletonButton outline>Xem gói hiện tại</SkeletonButton>
        </div>
      </div>
    </>
  );
}

function Billing() {
  return (
    <>
      <PageHeading title="Thanh toán" />
      <div className="space-y-(--component-gap)">
        <Line className="w-32 text-xl" />
        <div className="workspace-panel workspace-rows">
          {[0, 1, 2].map((row) => (
            <div
              key={row}
              className="flex min-h-[calc(var(--control-height)+0.25rem)] items-center gap-3 py-(--row-padding)"
            >
              <Skeleton className="size-3" />
              <Line className="w-16 text-sm" />
              {row === 0 && <Line className="ml-auto w-24 text-sm" />}
            </div>
          ))}
        </div>
        <p className="text-sm">
          <SkeletonText>
            Thay đổi gói và thanh toán chưa khả dụng trong bản mẫu.
          </SkeletonText>
        </p>
      </div>
      <div className="space-y-(--component-gap)">
        <Line className="w-20 text-xl" />
        <div className="workspace-panel p-(--panel-padding)">
          <Line className="w-32 text-sm" />
        </div>
      </div>
    </>
  );
}

function Help({ guide }: { guide: boolean }) {
  return (
    <>
      <PageHeading
        title={guide ? "Hướng dẫn sử dụng" : "Chính sách bản mẫu"}
        description={
          guide
            ? "Thử quy trình từ hồ sơ đến duyệt CV trong Job Hunter."
            : "Cách Job Hunter lưu dữ liệu trong bản mẫu."
        }
      />
      {guide ? (
        <div className="workspace-panel workspace-rows pl-[calc(var(--panel-padding)+1.25rem)]">
          {guideSteps.map(({ href, description }) => (
            <div key={href} className="space-y-1 py-(--cell-padding) pl-1">
              <Line className="w-40" />
              <p className="text-sm text-pretty">
                <SkeletonText>{description}</SkeletonText>
              </p>
              <div className="flex h-(--control-height) items-center">
                <Line className="w-24 text-sm" />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="workspace-panel workspace-rows">
          {policySections.map(({ id, paragraphs }) => (
            <div key={id} className="space-y-2 py-(--cell-padding)">
              <Line className="w-40" />
              {paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-sm">
                  <SkeletonText>{paragraph}</SkeletonText>
                </p>
              ))}
            </div>
          ))}
        </div>
      )}
    </>
  );
}

export function SettingsSkeleton({ path }: { path: string }) {
  const sections = {
    "/settings": <Account />,
    "/settings/account": <Account />,
    "/settings/appearance": <Appearance />,
    "/settings/automation": <Automation />,
    "/settings/developer": <Developer />,
    "/settings/usage": <Usage />,
    "/settings/billing": <Billing />,
    "/settings/trash": (
      <>
        <PageHeading title="Thùng rác" />
        <div className="workspace-panel grid justify-items-center gap-(--row-padding) px-(--panel-padding) py-[calc(var(--cell-padding)+1.5rem)]">
          <Skeleton className="size-(--icon-size-xl)" />
          <Line className="w-40 text-sm" />
        </div>
      </>
    ),
    "/settings/help": (
      <>
        <PageHeading title="Trợ giúp" />
        <HelpPanel loading />
      </>
    ),
    "/settings/help/guide": <Help guide />,
    "/settings/help/policy": <Help guide={false} />,
  };
  return (
    <div className="max-w-3xl space-y-(--workspace-gap)">
      {sections[path as keyof typeof sections]}
    </div>
  );
}
