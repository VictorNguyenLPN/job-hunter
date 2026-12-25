import {
  Bot,
  BrainCircuit,
  BriefcaseBusiness,
  FileText,
  Mail,
  MapPin,
  Moon,
  RefreshCw,
  Sun,
} from "@/components/ui/icons";
import Image from "next/image";
import { Fragment, useState } from "react";
import { IconButton } from "@/components/ui/icon-button";
import { Skeleton, SkeletonText } from "@/components/ui/skeleton";
import type { Appearance } from "../../../../../../assets/brand/appearance";

function PreviewMark() {
  return (
    <>
      <Image
        src="/brand/mark.svg"
        alt=""
        width={24}
        height={24}
        className="h-auto max-w-full dark:hidden"
      />
      <Image
        src="/brand/mark-dark.svg"
        alt=""
        width={24}
        height={24}
        className="hidden h-auto max-w-full dark:block"
      />
    </>
  );
}

function ThemeScene({
  scheme,
  appearance,
}: {
  scheme: "light" | "dark";
  appearance: Appearance;
}) {
  const dark = scheme === "dark";
  return (
    <div
      data-preview-scheme={scheme}
      data-palette={appearance.palette}
      data-palette-mode={appearance.paletteMode}
      className={
        "absolute inset-0 flex items-end justify-center bg-linear-to-br " +
        (dark
          ? "from-blue-900 via-blue-950 to-slate-950"
          : "from-sky-500 via-blue-500 to-blue-700")
      }
    >
      {dark ? (
        <Moon className="absolute top-1.5 right-2 size-(--icon-size-sm) fill-slate-300 text-slate-300" />
      ) : (
        <Sun className="absolute top-1.5 left-2 size-(--icon-size-sm) fill-amber-200 text-amber-100" />
      )}
      <div className="bg-card flex h-3/4 w-4/5 overflow-hidden rounded-t-md shadow-sm">
        <div className="bg-sidebar border-border flex w-1/3 flex-col items-center gap-1 border-r p-1">
          <Image
            src={dark ? "/brand/mark-dark.svg" : "/brand/mark.svg"}
            alt=""
            width={16}
            height={16}
          />
          <span className="bg-sidebar-accent h-1.5 w-full rounded-sm" />
          <span className="bg-border h-1 w-3/4 rounded-full" />
        </div>
        <div className="min-w-0 flex-1 space-y-1 p-1 sm:space-y-1.5 sm:p-1.5">
          <div className="bg-muted-foreground/50 h-1 w-1/2 rounded-full" />
          <div className="bg-muted rounded-sm p-1">
            <div className="bg-muted-foreground/40 h-1 w-3/4 rounded-full" />
            <div className="bg-muted-foreground/20 mt-1 h-1 w-1/2 rounded-full" />
          </div>
          <div className="bg-primary/70 ml-auto h-1.5 w-1/3 rounded-sm" />
        </div>
      </div>
    </div>
  );
}

export function ThemePreview({
  scheme,
  appearance,
}: {
  scheme: Appearance["theme"];
  appearance: Appearance;
}) {
  return (
    <div
      aria-hidden="true"
      data-appearance-preview="theme"
      className="relative h-[calc(var(--control-height)+0.75rem)] w-full sm:h-[calc(var(--control-height)+2.25rem)]"
    >
      <ThemeScene
        scheme={scheme === "dark" ? "dark" : "light"}
        appearance={appearance}
      />
      {scheme === "system" && (
        <div className="absolute inset-0 [clip-path:inset(0_0_0_50%)]">
          <ThemeScene scheme="dark" appearance={appearance} />
        </div>
      )}
    </div>
  );
}

function PalettePreview() {
  return (
    <div className="bg-card flex h-full">
      <div className="bg-sidebar border-border flex w-1/3 flex-col gap-(--control-padding) border-r p-(--control-padding) @xl:gap-(--row-padding) @xl:p-(--cell-padding)">
        <div className="flex items-center gap-2">
          <PreviewMark />
          <span className="bg-muted-foreground/40 hidden h-2 w-1/2 max-w-20 rounded-full @xs:block" />
        </div>
        <span className="bg-muted-foreground/20 h-2 w-2/3 rounded-full" />
        <div className="bg-sidebar-accent rounded-md p-(--field-gap)">
          <span className="bg-sidebar-accent-foreground/50 block h-2 w-3/4 rounded-full" />
        </div>
        <span className="bg-muted-foreground/20 h-2 w-1/2 rounded-full" />
        <span className="bg-muted-foreground/20 h-2 w-3/5 rounded-full" />
      </div>
      <div className="bg-background flex min-w-0 flex-1 flex-col justify-between gap-(--field-gap) p-(--control-padding) @sm:p-(--panel-padding)">
        <span className="bg-muted-foreground/50 h-2.5 w-1/3 rounded-full" />
        <div className="bg-muted space-y-(--field-gap) rounded-md p-(--control-padding)">
          <span className="bg-muted-foreground/40 block h-2 w-3/4 rounded-full" />
          <span className="bg-muted-foreground/20 block h-2 w-1/2 rounded-full" />
        </div>
        <div className="flex items-center gap-2">
          <span className="bg-primary size-5 rounded-full @xs:size-6" />
          <span className="bg-muted-foreground/60 size-5 rounded-full @xs:size-6" />
          <span className="bg-accent border-border size-5 rounded-full border @xs:size-6" />
          <span className="bg-muted border-border size-5 rounded-full border @xs:size-6" />
          <span className="bg-primary ml-auto h-5 w-1/4 rounded-md @xs:h-6" />
        </div>
      </div>
    </div>
  );
}

export function MotionPreview({ motion }: { motion?: Appearance["motion"] }) {
  const [replay, setReplay] = useState(0);
  const reply =
    "Mạch Studio cần ứng viên biết React hoặc Vue. Bạn đã dùng React trong dự án Taskboard, nên mình sẽ đưa dự án này lên đầu CV.";

  return (
    <div
      data-appearance-preview="motion"
      className="bg-muted/60 border-border/60 rounded-lg border p-(--control-padding) @sm:p-(--cell-padding)"
    >
      <div className="flex items-center gap-(--field-gap)">
        {motion ? (
          <Bot
            className="text-accent-foreground size-(--icon-size-lg) shrink-0"
            aria-hidden="true"
          />
        ) : (
          <Skeleton className="size-(--icon-size-lg)" />
        )}
        <span className="setting-heading text-sm">
          {motion ? (
            "Trợ lý ứng tuyển"
          ) : (
            <SkeletonText>Trợ lý ứng tuyển</SkeletonText>
          )}
        </span>
        {motion ? (
          <IconButton
            className="ml-auto shrink-0 motion-reduce:invisible"
            icon={RefreshCw}
            label="Phát lại hiệu ứng"
            onClick={() => setReplay((count) => count + 1)}
          />
        ) : (
          <Skeleton className="ml-auto size-(--icon-button-size)" />
        )}
      </div>
      <p
        key={replay}
        className="mt-(--field-gap) text-sm leading-relaxed text-pretty"
      >
        {motion ? (
          reply.split(" ").map((word, index) => (
            <Fragment key={index}>
              {index > 0 && " "}
              <span
                className="inline-block"
                style={{ animationDelay: `${index * 60}ms` }}
              >
                {word}
              </span>
            </Fragment>
          ))
        ) : (
          <SkeletonText>{reply}</SkeletonText>
        )}
      </p>
    </div>
  );
}

export function DensityPreview({ loading = false }: { loading?: boolean }) {
  return (
    <div
      aria-hidden="true"
      data-appearance-preview="density"
      className="text-muted-foreground divide-border w-full divide-y"
    >
      {[BriefcaseBusiness, FileText, Mail].map((Icon) => (
        <div
          key={Icon.displayName}
          className="flex min-h-(--control-height) items-center gap-(--control-padding) py-(--row-padding)"
        >
          {loading ? (
            <Skeleton className="size-(--row-icon-size) rounded-lg" />
          ) : (
            <span className="row-icon">
              <Icon className="size-(--icon-size-lg)" />
            </span>
          )}
          <div className="min-w-0 flex-1 space-y-1.5">
            <span className="bg-muted-foreground/40 block h-2 w-3/4 rounded-full" />
            <span className="bg-muted-foreground/20 block h-1.5 w-1/2 rounded-full" />
          </div>
          <span className="bg-muted h-4 w-10 rounded-full @xs:w-14" />
        </div>
      ))}
    </div>
  );
}

export function AppearancePreview({
  setting,
}: {
  setting: "palette" | "textSize";
}) {
  return (
    <div
      aria-hidden="true"
      data-appearance-preview={setting}
      className={
        "text-muted-foreground border-border/60 @container overflow-hidden rounded-lg border " +
        (setting === "palette"
          ? "bg-muted/60 h-[calc(8rem+2*var(--cell-padding))] @xl:h-[calc(10rem+2*var(--cell-padding))]"
          : "bg-muted/60 h-(--preview-height) @xl:h-[calc(var(--preview-height)+1rem)]")
      }
    >
      {setting === "palette" && <PalettePreview />}
      {setting === "textSize" && (
        <div className="flex h-full flex-col items-center justify-center gap-1 px-(--control-padding)">
          <p className="text-foreground flex items-center gap-2 text-base font-medium">
            <BrainCircuit
              aria-hidden="true"
              className="size-(--icon-size-lg) shrink-0"
            />
            Kỹ sư AI
          </p>
          <p className="flex items-center gap-1.5 text-sm">
            <MapPin aria-hidden="true" className="shrink-0" />
            Mạch Studio · Hà Nội
          </p>
        </div>
      )}
    </div>
  );
}
