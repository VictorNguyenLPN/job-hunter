"use client";

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import {
  Check,
  Monitor,
  Moon,
  Plus,
  RotateCcw,
  Sun,
  Undo2,
} from "@/components/ui/icons";
import { PageHeading } from "@/components/page-heading";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Line, Skeleton, SkeletonText } from "@/components/ui/skeleton";
import { InitialSettingsScript } from "../initial-settings-script";
import { AppearanceOptions } from "./appearance-options";
import {
  AppearancePreview,
  DensityPreview,
  MotionPreview,
  ThemePreview,
} from "./appearance-preview";
import {
  appearanceChangedEvent,
  updateWorkspaceAppearance,
} from "@/lib/workspace-appearance";
import {
  appearanceOptions,
  defaultAppearance,
  loadAppearance,
  normalizeAppearance,
  type Appearance,
  type AppearanceSetting,
} from "../../../../../../assets/brand/appearance";

const themeIcons = { light: Sun, dark: Moon, system: Monitor };
const fontHint =
  "Nếu thiết bị chưa có OpenAI Sans, ứng dụng sẽ dùng Geist Sans.";
const textSliders = {
  fontWeight: appearanceOptions.fontWeight,
  textSize: appearanceOptions.textSize,
};

function isDefaultAppearance(value: Appearance, defaults: Appearance) {
  return (
    !value.customColor &&
    (Object.keys(defaults) as AppearanceSetting[]).every(
      (key) => value[key] === defaults[key],
    )
  );
}

// The root script has already validated the saved IDs and applied them to <html>.
const initialControls = `{
  const settings = document.documentElement.dataset;
  if (settings.theme) {
    for (const name of ["theme", "palette", "paletteMode", "density", "motion"]) {
      for (const radio of document.getElementsByName("appearance-" + name)) {
        radio.checked = radio.value === settings[name];
      }
    }
    for (const scene of document.querySelectorAll("[data-appearance-preview=theme] [data-palette]")) {
      scene.dataset.palette = settings.palette;
      scene.dataset.paletteMode = settings.paletteMode;
    }
    const picker = document.getElementById("appearance-custom-color");
    picker.value = document.documentElement.style.getPropertyValue("--custom-color") || picker.value;
    picker.parentElement.dataset.selected = String(settings.palette === "custom");
    const isDefault = (${isDefaultAppearance});
    document.getElementById("appearance-reset").disabled = isDefault({
      ...settings,
      language: document.documentElement.lang,
      customColor: document.documentElement.style.getPropertyValue("--custom-color"),
    }, ${JSON.stringify(defaultAppearance)});
    for (const name of ["font", "iconSet"]) {
      document.getElementById("appearance-" + name).value = settings[name];
    }
    for (const [name, options] of Object.entries(${JSON.stringify(textSliders)})) {
      const selected = options.find(option => option.id === settings[name]);
      const slider = document.getElementById("appearance-" + name);
      slider.value = selected.value;
      slider.setAttribute("style", "--slider-progress:" + (slider.value - slider.min) / (slider.max - slider.min));
      slider.setAttribute("aria-valuetext", selected.label);
      document.getElementById(slider.id + "-label").textContent = selected.label;
    }
    if (settings.font !== "openai-sans") {
      document.getElementById("appearance-font").removeAttribute("aria-describedby");
    }
  }
}`;

function ThemePicker({
  appearance,
  label,
}: {
  appearance: Appearance;
  label: string;
}) {
  return (
    <div
      role="radiogroup"
      aria-labelledby="appearance-theme"
      className="grid grid-cols-4 gap-(--field-gap) @sm:grid-cols-[1.5fr_repeat(3,minmax(0,1fr))] @sm:gap-x-(--cell-padding)"
    >
      <span
        id="appearance-theme"
        className="setting-heading row-span-2 self-center text-left text-sm text-balance"
      >
        {label}
      </span>
      {appearanceOptions.theme.map((option) => {
        const Icon = themeIcons[option.id];
        return (
          <label
            key={option.id}
            className="row-span-2 grid min-w-0 cursor-pointer grid-rows-subgrid"
          >
            <input
              type="radio"
              name="appearance-theme"
              value={option.id}
              checked={option.id === appearance.theme}
              className="peer sr-only"
              onChange={() =>
                updateWorkspaceAppearance({ ...appearance, theme: option.id })
              }
            />
            <div className="border-border peer-checked:ring-ring peer-focus-visible:outline-ring overflow-hidden rounded-lg border hover:border-input peer-checked:ring-2 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4">
              <ThemePreview scheme={option.scheme} appearance={appearance} />
            </div>
            <span className="text-muted-foreground flex min-h-8 items-center justify-center gap-1.5 text-center text-xs font-normal text-balance @lg:text-sm">
              <Icon aria-hidden="true" className="hidden shrink-0 @lg:block" />
              {option.label}
            </span>
          </label>
        );
      })}
    </div>
  );
}

function PalettePicker({
  appearance,
  label,
}: {
  appearance: Appearance;
  label: string;
}) {
  const custom = appearanceOptions.palette.find(
    (option) => option.id === "custom",
  )!;
  return (
    <div className="space-y-(--field-gap)">
      <AppearanceOptions
        setting="paletteMode"
        label={label}
        appearance={appearance}
      />
      <div className="grid w-fit grid-cols-5 @xl:grid-cols-10">
        <div
          role="radiogroup"
          aria-labelledby="appearance-palette"
          className="contents"
        >
          {appearanceOptions.palette
            .filter((option) => option.id !== "custom")
            .map((option) => (
              <label
                key={option.id}
                title={option.label}
                className="has-focus-visible:outline-ring hover:bg-muted grid size-(--icon-button-size) cursor-pointer place-items-center rounded-full has-focus-visible:outline-2 has-focus-visible:-outline-offset-2"
              >
                <input
                  type="radio"
                  name="appearance-palette"
                  value={option.id}
                  aria-label={option.label}
                  checked={appearance.palette === option.id}
                  className="peer sr-only"
                  onChange={() =>
                    updateWorkspaceAppearance({
                      ...appearance,
                      palette: option.id,
                    })
                  }
                />
                <span
                  data-preview-scheme="light"
                  data-palette={option.id}
                  className={
                    "grid size-7 place-items-center rounded-full border [&_svg]:hidden peer-checked:[&_svg]:block " +
                    (option.id === "default"
                      ? "border-input text-foreground bg-[conic-gradient(var(--secondary)_25%,var(--card)_0_50%,var(--secondary)_0_75%,var(--card)_0)] bg-size-[10px_10px]"
                      : "bg-(--palette-color) text-foreground border-black/10")
                  }
                >
                  <Check
                    aria-hidden="true"
                    className="[stroke-width:calc(var(--icon-stroke-width,2)+1)]"
                  />
                </span>
              </label>
            ))}
        </div>
        <label
          title={custom.label}
          data-selected={appearance.palette === "custom"}
          className="group has-focus-visible:outline-ring hover:bg-muted relative grid size-(--icon-button-size) cursor-pointer place-items-center rounded-full has-focus-visible:outline-2 has-focus-visible:-outline-offset-2"
        >
          <input
            id="appearance-custom-color"
            type="color"
            aria-label={custom.label}
            value={appearance.customColor ?? "#d14b70"}
            className="absolute inset-0 size-full cursor-pointer opacity-0"
            onInput={(event) =>
              updateWorkspaceAppearance({
                ...appearance,
                palette: "custom",
                customColor: event.currentTarget.value,
              })
            }
          />
          <span className="pointer-events-none grid size-7 place-items-center rounded-full border border-black/10 bg-[conic-gradient(#ef4444,#facc15,#22c55e,#06b6d4,#6366f1,#ec4899,#ef4444)] text-white group-data-[selected=true]:bg-(--custom-color) group-data-[selected=true]:bg-none">
            <Plus
              aria-hidden="true"
              className="drop-shadow-sm group-data-[selected=true]:hidden"
            />
            <Check
              aria-hidden="true"
              className="hidden drop-shadow-[0_1px_1px_#000] group-data-[selected=true]:block"
            />
          </span>
        </label>
      </div>
    </div>
  );
}

function TextSlider({
  appearance,
  setting,
  label,
}: {
  appearance?: Appearance;
  setting: keyof typeof textSliders;
  label: string;
}) {
  const options = textSliders[setting];
  const min = options[0].value;
  const max = options[options.length - 1].value;
  const selected =
    options.find((option) => option.id === appearance?.[setting]) ?? options[0];
  const id = `appearance-${setting}`;
  const isWeight = setting === "fontWeight";
  if (!appearance) {
    return (
      <div>
        <p className="setting-heading mb-1 text-sm">
          <SkeletonText>{label}</SkeletonText>
        </p>
        <div className="flex h-(--control-height) items-center">
          <Skeleton className="h-1 w-full" />
        </div>
        <div className="flex items-baseline justify-between">
          <Line className={isWeight ? "w-3 text-base" : "w-3 text-xs"} />
          <Line className="w-12 text-xs" />
          <Line className={isWeight ? "w-3 text-base" : "w-3 text-xl"} />
        </div>
      </div>
    );
  }
  return (
    <div className="min-w-0">
      <Label htmlFor={id} className="setting-heading mb-1">
        {label}
      </Label>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={options[1].value - options[0].value}
        value={selected.value}
        aria-valuetext={selected.label}
        style={
          {
            "--slider-progress": String((selected.value - min) / (max - min)),
          } as CSSProperties
        }
        className="appearance-slider block h-(--control-height) w-full cursor-pointer rounded-lg focus-visible:outline-ring focus-visible:outline-2"
        onChange={(event) => {
          const option = options.find(
            (item) => item.value === event.currentTarget.valueAsNumber,
          );
          if (option)
            updateWorkspaceAppearance({ ...appearance, [setting]: option.id });
        }}
      />
      <div
        aria-hidden="true"
        className="text-muted-foreground flex items-baseline justify-between text-xs"
      >
        <span className={isWeight ? "text-base font-[200]" : undefined}>A</span>
        <span id={`${id}-label`} className="text-foreground font-medium">
          {selected.label}
        </span>
        <span className={isWeight ? "text-base font-[600]" : "text-xl"}>A</span>
      </div>
    </div>
  );
}

function AppearanceSelect({
  setting,
  label,
  appearance,
}: {
  setting: "language" | "font" | "iconSet";
  label: string;
  appearance?: Appearance;
}) {
  const id = `appearance-${setting}`;
  const showDescription =
    setting === "font" && appearance?.font === "openai-sans";

  return (
    <div className="grid min-w-0 grid-cols-[minmax(0,1fr)_55%] items-center gap-(--field-gap) @xl:grid-cols-1">
      <Label htmlFor={id} className="setting-heading text-balance">
        {appearance ? label : <SkeletonText>{label}</SkeletonText>}
      </Label>
      {appearance ? (
        <Select
          id={id}
          aria-describedby={showDescription ? `${id}-description` : undefined}
          className="bg-muted/30 border-input/90"
          value={appearance[setting]}
          onChange={(event) =>
            updateWorkspaceAppearance({
              ...appearance,
              [setting]: event.target.value,
            })
          }
        >
          {appearanceOptions[setting].map((option) => (
            <option
              key={option.id}
              value={option.id}
              disabled={"available" in option && !option.available}
            >
              {option.label}
            </option>
          ))}
        </Select>
      ) : (
        <Skeleton className="h-(--button-height) w-full rounded-lg" />
      )}
    </div>
  );
}

export function TextSettings({ appearance }: { appearance?: Appearance }) {
  return (
    <div className="space-y-(--component-gap) py-(--cell-padding)">
      <div className="space-y-(--field-gap)">
        <div className="grid gap-(--row-padding) @xl:grid-cols-3 @xl:gap-(--component-gap)">
          <AppearanceSelect
            setting="language"
            label="Ngôn ngữ"
            appearance={appearance}
          />
          <AppearanceSelect
            setting="font"
            label="Phông chữ"
            appearance={appearance}
          />
          <AppearanceSelect
            setting="iconSet"
            label="Bộ biểu tượng"
            appearance={appearance}
          />
        </div>
        <p
          id="appearance-font-description"
          data-description="font"
          className="text-muted-foreground text-xs text-pretty"
        >
          {appearance ? fontHint : <SkeletonText>{fontHint}</SkeletonText>}
        </p>
      </div>
      <TextSlider
        setting="textSize"
        label="Cỡ chữ và biểu tượng"
        appearance={appearance}
      />
      <TextSlider
        setting="fontWeight"
        label="Độ đậm chữ và biểu tượng"
        appearance={appearance}
      />
      {appearance ? (
        <AppearancePreview setting="textSize" />
      ) : (
        <Skeleton className="h-(--preview-height) w-full rounded-lg @xl:h-[calc(var(--preview-height)+1rem)]" />
      )}
    </div>
  );
}

function AppearanceSection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="space-y-(--component-gap)">
      <h2 id={id} className="text-xl font-semibold">
        {title}
      </h2>
      <div className="workspace-panel workspace-rows @container">
        {children}
      </div>
    </section>
  );
}

export function AppearanceSettings() {
  const [appearance, setAppearance] = useState(loadAppearance);
  const [previous, setPrevious] = useState<Appearance>();

  useEffect(() => {
    function syncAppearance(event: Event) {
      setPrevious(undefined);
      setAppearance(
        normalizeAppearance((event as CustomEvent<unknown>).detail),
      );
    }

    window.addEventListener(appearanceChangedEvent, syncAppearance);
    return () =>
      window.removeEventListener(appearanceChangedEvent, syncAppearance);
  }, []);

  const actionLabel = previous ? "Hoàn tác" : "Khôi phục mặc định";
  const ActionIcon = previous ? Undo2 : RotateCcw;

  function resetOrUndo() {
    if (previous) {
      updateWorkspaceAppearance(previous);
    } else {
      updateWorkspaceAppearance(defaultAppearance);
      setPrevious(appearance);
    }
  }

  return (
    <>
      <PageHeading
        title="Giao diện"
        action={
          <Button
            id="appearance-reset"
            variant="outline"
            title={actionLabel}
            aria-label={actionLabel}
            className="@max-lg:size-(--icon-button-size) @max-lg:p-0"
            disabled={
              !previous && isDefaultAppearance(appearance, defaultAppearance)
            }
            onClick={resetOrUndo}
          >
            <ActionIcon aria-hidden="true" />
            <span className="hidden @lg:inline">{actionLabel}</span>
          </Button>
        }
      />
      <div className="space-y-(--workspace-gap)">
        <AppearanceSection id="appearance-colors" title="Chủ đề">
          <div className="py-(--cell-padding)">
            <ThemePicker appearance={appearance} label="Chế độ hiển thị" />
          </div>
          <div className="space-y-(--component-gap) py-(--cell-padding)">
            <PalettePicker appearance={appearance} label="Bảng màu" />
            <AppearancePreview setting="palette" />
          </div>
        </AppearanceSection>
        <AppearanceSection
          id="appearance-text"
          title="Ngôn ngữ, chữ và biểu tượng"
        >
          <TextSettings appearance={appearance} />
        </AppearanceSection>
        <AppearanceSection id="appearance-layout" title="Bố cục và hiệu ứng">
          <div className="space-y-(--component-gap) py-(--cell-padding)">
            <AppearanceOptions
              setting="density"
              label="Mật độ hiển thị"
              appearance={appearance}
            />
            <DensityPreview />
          </div>
          <div className="space-y-(--component-gap) py-(--cell-padding)">
            <AppearanceOptions
              setting="motion"
              label="Hiệu ứng"
              appearance={appearance}
            />
            <MotionPreview key={appearance.motion} motion={appearance.motion} />
          </div>
        </AppearanceSection>
        <InitialSettingsScript source={initialControls} />
      </div>
    </>
  );
}
