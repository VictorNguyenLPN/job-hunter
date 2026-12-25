"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { Check, Monitor, Moon, Plus, Sun } from "@/components/ui/icons";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { InitialSettingsScript } from "../initial-settings-script";
import { AppearancePreview, ThemePreview } from "./appearance-preview";
import {
  appearanceChangedEvent,
  updateWorkspaceAppearance,
} from "@/lib/workspace-appearance";
import {
  appearanceOptions,
  loadAppearance,
  normalizeAppearance,
  type Appearance,
  type AppearanceSetting,
} from "../../../../../../assets/brand/appearance";

const groups = [
  {
    id: "appearance-colors",
    title: "Chủ đề",
    fields: [
      { setting: "theme", label: "Chế độ hiển thị" },
      { setting: "palette", label: "Bảng màu" },
    ],
  },
  {
    id: "appearance-text",
    title: "Ngôn ngữ và văn bản",
    fields: [
      { setting: "language", label: "Ngôn ngữ hệ thống" },
      { setting: "font", label: "Phông chữ" },
      { setting: "fontWeight", label: "Độ đậm chữ và biểu tượng" },
      { setting: "textSize", label: "Cỡ chữ và biểu tượng" },
    ],
  },
  {
    id: "appearance-layout",
    title: "Bố cục và hiệu ứng",
    fields: [
      { setting: "density", label: "Mật độ hiển thị" },
      { setting: "motion", label: "Hiệu ứng" },
    ],
  },
] as const;

const themeIcons = { light: Sun, dark: Moon, system: Monitor };
export const appearanceDescriptions = {
  density: "Điều chỉnh kích thước điều khiển và khoảng cách giữa các mục.",
  font: "Nếu thiết bị chưa có OpenAI Sans, ứng dụng sẽ dùng Geist Sans.",
  motionPriority:
    "Giảm chuyển động phụ hoặc thêm hiệu ứng cho nút bấm và danh sách.",
};
const textSliders = {
  fontWeight: appearanceOptions.fontWeight,
  textSize: appearanceOptions.textSize,
};

// The root script has already validated the saved IDs and applied them to <html>.
const initialControls = `{
  const settings = document.documentElement.dataset;
  if (settings.theme) {
    for (const name of ["theme", "palette", "paletteMode"]) {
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
    for (const name of ["density", "font", "motion", "motionPriority"]) {
      document.getElementById("appearance-" + name).value = settings[name];
    }
    document.getElementById("appearance-motionPriority").disabled = settings.motion === "none";
    for (const [name, options] of Object.entries(${JSON.stringify(textSliders)})) {
      const selected = options.find(option => option.id === settings[name]);
      const slider = document.getElementById("appearance-" + name);
      slider.value = selected.value;
      slider.setAttribute("style", "--slider-progress:" + (slider.value - slider.min) / (slider.max - slider.min));
      slider.setAttribute("aria-valuetext", selected.label);
      document.getElementById(slider.id + "-label").textContent = selected.label;
    }
    const hint = document.getElementById("appearance-font-description");
    hint.hidden = settings.font !== "openai-sans";
    if (hint.hidden) document.getElementById("appearance-font").removeAttribute("aria-describedby");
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
              <Icon
                aria-hidden="true"
                className="hidden shrink-0 @lg:block"
              />
              {option.label}
            </span>
          </label>
        );
      })}
    </div>
  );
}

function PaletteModePicker({ appearance }: { appearance: Appearance }) {
  return (
    <div
      role="radiogroup"
      aria-label="Phạm vi áp dụng màu"
      className="bg-muted inline-flex rounded-lg p-1"
    >
      {appearanceOptions.paletteMode.map(({ id, label }) => (
        <label key={id} className="-my-1 cursor-pointer py-1">
          <input
            type="radio"
            name="appearance-paletteMode"
            value={id}
            checked={appearance.paletteMode === id}
            className="peer sr-only"
            onChange={() =>
              updateWorkspaceAppearance({ ...appearance, paletteMode: id })
            }
          />
          <span className="text-muted-foreground peer-checked:bg-card peer-checked:text-foreground peer-focus-visible:outline-ring flex min-h-[calc(var(--control-height)-0.5rem)] items-center rounded-md px-2 text-sm font-medium whitespace-nowrap peer-checked:shadow-xs peer-focus-visible:outline-2 @sm:px-(--control-padding)">
            {label}
          </span>
        </label>
      ))}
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
      <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
        <span id="appearance-palette" className="setting-heading text-sm">
          {label}
        </span>
        <PaletteModePicker appearance={appearance} />
      </div>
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
                      : "bg-(--palette-color) text-primary-foreground border-black/10")
                  }
                >
                  <Check
                    aria-hidden="true"
                    className="drop-shadow-[0_1px_1px_#000] [stroke-width:calc(var(--icon-stroke-width,2)+1)]"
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
  appearance: Appearance;
  setting: keyof typeof textSliders;
  label: string;
}) {
  const options = textSliders[setting];
  const min = options[0].value;
  const max = options[options.length - 1].value;
  const selected =
    options.find((option) => option.id === appearance[setting]) ?? options[0];
  const id = `appearance-${setting}`;
  const isWeight = setting === "fontWeight";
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
  setting: "language" | "font" | "density" | "motion" | "motionPriority";
  label: string;
  appearance: Appearance;
}) {
  const id = `appearance-${setting}`;
  const description =
    setting === "density" || setting === "font" || setting === "motionPriority"
      ? appearanceDescriptions[setting]
      : undefined;
  const showDescription =
    !!description && (setting !== "font" || appearance.font === "openai-sans");

  return (
    <div className="grid grid-cols-[minmax(0,1fr)_clamp(9.5rem,55%,14rem)] items-center gap-x-(--field-gap) gap-y-1 @sm:gap-x-(--cell-padding)">
      <Label htmlFor={id} className="setting-heading text-balance">
        {label}
      </Label>
      {description && (
        <p
          id={`${id}-description`}
          hidden={!showDescription}
          className="text-muted-foreground col-span-2 row-start-2 text-sm text-pretty @md:col-span-1"
        >
          {description}
        </p>
      )}
      <Select
        id={id}
        disabled={setting === "motionPriority" && appearance.motion === "none"}
        aria-describedby={showDescription ? `${id}-description` : undefined}
        className="bg-muted/30 border-input/90 col-start-2 row-start-1 disabled:cursor-not-allowed disabled:opacity-50 @md:aria-[describedby]:row-span-2"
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
    </div>
  );
}

function AppearanceRow({
  setting,
  label,
  appearance,
}: {
  setting: Exclude<
    AppearanceSetting,
    "paletteMode" | "motionPriority" | "iconSet"
  >;
  label: string;
  appearance: Appearance;
}) {
  return (
    <div className="space-y-(--row-padding) py-(--cell-padding)">
      {setting === "theme" ? (
        <ThemePicker appearance={appearance} label={label} />
      ) : setting === "palette" ? (
        <PalettePicker appearance={appearance} label={label} />
      ) : setting === "textSize" || setting === "fontWeight" ? (
        <TextSlider appearance={appearance} setting={setting} label={label} />
      ) : (
        <AppearanceSelect
          setting={setting}
          label={label}
          appearance={appearance}
        />
      )}
      {setting === "motion" && (
        <AppearanceSelect
          setting="motionPriority"
          label="Ưu tiên"
          appearance={appearance}
        />
      )}
      {setting !== "theme" && setting !== "language" && (
        <AppearancePreview
          key={
            setting === "motion"
              ? `${appearance.motion}-${appearance.motionPriority}`
              : setting
          }
          setting={setting}
        />
      )}
    </div>
  );
}

export function AppearanceSettings() {
  const [appearance, setAppearance] = useState(loadAppearance);

  useEffect(() => {
    function syncAppearance(event: Event) {
      setAppearance(
        normalizeAppearance((event as CustomEvent<unknown>).detail),
      );
    }

    window.addEventListener(appearanceChangedEvent, syncAppearance);
    return () =>
      window.removeEventListener(appearanceChangedEvent, syncAppearance);
  }, []);

  return (
    <div className="space-y-(--workspace-gap)">
      {groups.map(({ id, title, fields }) => (
        <section
          key={id}
          aria-labelledby={id}
          className="space-y-(--cell-padding)"
        >
          <h2 id={id} className="text-xl font-semibold">
            {title}
          </h2>
          <div className="workspace-panel workspace-rows @container">
            {fields.map((field) => (
              <AppearanceRow
                key={field.setting}
                {...field}
                appearance={appearance}
              />
            ))}
          </div>
        </section>
      ))}
      <InitialSettingsScript source={initialControls} />
    </div>
  );
}
