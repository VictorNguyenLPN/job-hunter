import {
  Blend,
  CircleOff,
  Paintbrush,
  Palette,
  Rows2,
  Rows3,
  Rows4,
  Waves,
} from "@/components/ui/icons";
import { SkeletonText } from "@/components/ui/skeleton";
import { updateWorkspaceAppearance } from "@/lib/workspace-appearance";
import { cn } from "@/lib/utils";
import {
  appearanceOptions,
  type Appearance,
} from "../../../../../../assets/brand/appearance";

const icons = {
  normal: Paintbrush,
  full: Palette,
  narrow: Rows4,
  compact: Rows3,
  default: Rows2,
  none: CircleOff,
  fade: Blend,
  smooth: Waves,
};

type OptionSetting = "paletteMode" | "density" | "motion";

export function AppearanceOptions({
  setting,
  label,
  description,
  appearance,
}: {
  setting: OptionSetting;
  label: string;
  description?: string;
  appearance?: Appearance;
}) {
  const name = `appearance-${setting}`;
  const isPalette = setting === "paletteMode";

  return (
    <div className="flex flex-wrap items-center justify-between gap-x-(--cell-padding) gap-y-(--field-gap)">
      <div
        className={
          isPalette ? "min-w-0" : "min-w-0 grow basis-full @xl:basis-48"
        }
      >
        <span
          id={isPalette ? "appearance-palette" : name}
          className="setting-heading block text-sm"
        >
          {appearance ? label : <SkeletonText>{label}</SkeletonText>}
        </span>
        {description && (
          <p
            id={`${name}-description`}
            className="text-muted-foreground mt-1 text-sm text-pretty"
          >
            {appearance ? (
              description
            ) : (
              <SkeletonText>{description}</SkeletonText>
            )}
          </p>
        )}
      </div>
      <div
        role={appearance ? "radiogroup" : undefined}
        aria-label={isPalette ? "Phạm vi áp dụng màu" : undefined}
        aria-labelledby={isPalette ? undefined : name}
        aria-describedby={description ? `${name}-description` : undefined}
        style={{
          gridTemplateColumns: `repeat(${appearanceOptions[setting].length}, minmax(0, 1fr))`,
        }}
        className={cn(
          "appearance-options bg-muted relative grid rounded-lg p-1",
          !isPalette && "w-full @xl:w-auto",
          !appearance && "skeleton",
        )}
      >
        {appearanceOptions[setting].map(({ id, label }) => {
          const Icon = icons[id];
          return (
            <label key={id} className="relative min-w-0 cursor-pointer">
              {appearance && (
                <input
                  type="radio"
                  name={name}
                  value={id}
                  checked={appearance[setting] === id}
                  className="peer sr-only"
                  onChange={() =>
                    updateWorkspaceAppearance({ ...appearance, [setting]: id })
                  }
                />
              )}
              <span
                className={cn(
                  "peer-checked:text-foreground peer-focus-visible:outline-ring flex h-full min-h-[calc(var(--button-height)-0.5rem)] items-center justify-center gap-1 rounded-md px-1 text-center text-xs font-medium text-balance peer-focus-visible:outline-2 @lg:gap-1.5 @lg:px-(--button-padding) @lg:text-sm",
                  !isPalette && "flex-col py-1 @md:flex-row",
                  appearance ? "text-muted-foreground" : "text-transparent",
                )}
              >
                <Icon aria-hidden="true" className="shrink-0" />
                {label}
              </span>
            </label>
          );
        })}
      </div>
    </div>
  );
}
