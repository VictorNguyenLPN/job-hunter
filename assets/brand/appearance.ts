export const appearanceOptions = {
  theme: [
    { id: "light", label: "Sáng", scheme: "light" },
    { id: "dark", label: "Tối", scheme: "dark" },
    { id: "system", label: "Theo hệ thống", scheme: "system" },
  ],
  palette: [
    { id: "default", label: "Mặc định" },
    { id: "job-hunter", label: "Job Hunter" },
    { id: "ocean", label: "Xanh biển" },
    { id: "sage", label: "Xanh lá" },
    { id: "lavender", label: "Tím nhạt" },
    { id: "rose", label: "Hồng" },
    { id: "amber", label: "Vàng hổ phách" },
    { id: "teal", label: "Xanh ngọc" },
    { id: "indigo", label: "Chàm" },
    { id: "custom", label: "Màu tùy chỉnh" },
  ],
  paletteMode: [
    { id: "normal", label: "Đơn giản" },
    { id: "full", label: "Đầy đủ" },
  ],
  language: [{ id: "vi", label: "Tiếng Việt" }],
  iconSet: [
    { id: "lucide", label: "Lucide" },
    { id: "phosphor", label: "Phosphor" },
    { id: "lobehub", label: "LobeHub" },
    { id: "openai", label: "OpenAI" },
  ],
  font: [
    {
      id: "openai-sans",
      label: "OpenAI Sans",
      cssVariable: "--font-openai-sans",
      available: true,
    },
    {
      id: "geist",
      label: "Geist Sans",
      cssVariable: "--font-geist",
      available: true,
    },
    {
      id: "chatgpt-web",
      label: "Phông hệ thống",
      cssVariable: "--font-chatgpt-web",
      available: true,
    },
  ],
  fontWeight: ([200, 250, 300, 350, 400, 450, 500, 550, 600] as const).map(
    (value) => ({ id: `${value}` as const, label: String(value), value }),
  ),
  textSize: [
    { id: "smaller", label: "Rất nhỏ", value: 0 },
    { id: "small", label: "Nhỏ", value: 1 },
    { id: "default", label: "Mặc định", value: 2 },
    { id: "large", label: "Lớn", value: 3 },
    { id: "larger", label: "Rất lớn", value: 4 },
  ],
  density: [
    { id: "narrow", label: "Hẹp" },
    { id: "compact", label: "Gọn" },
    { id: "default", label: "Tiêu chuẩn" },
    { id: "comfortable", label: "Thoáng" },
  ],
  motion: [
    { id: "none", label: "Không" },
    { id: "fade", label: "Fade in" },
    { id: "smooth", label: "Smooth" },
  ],
  motionPriority: [
    { id: "performance", label: "Độ mượt" },
    { id: "effects", label: "Nhiều hiệu ứng" },
  ],
} as const;

type AppearanceOptions = typeof appearanceOptions;
export type AppearanceSetting = keyof AppearanceOptions;

export type Appearance = {
  [Key in AppearanceSetting]: AppearanceOptions[Key][number]["id"];
} & { customColor?: string };

export const defaultAppearance = {
  theme: "light",
  palette: "default",
  paletteMode: "full",
  language: "vi",
  iconSet: "lucide",
  font: "openai-sans",
  fontWeight: "400",
  textSize: "default",
  density: "default",
  motion: "smooth",
  motionPriority: "performance",
} as const satisfies Appearance;

export const appearanceStorageKey = "job-hunter:appearance:v1";
type AppearanceStorage = Pick<Storage, "getItem" | "setItem">;
export const darkModeQuery = "(prefers-color-scheme: dark)";

// Keep the browser's first paint and React updates on the same validation rules.
function appearanceRuntime(
  appearanceOptions: AppearanceOptions,
  defaultAppearance: Appearance,
  storageKey: string,
  darkModeQuery: string,
) {
  function normalizeAppearance(value?: unknown): Appearance {
    const preferences =
      value && typeof value === "object"
        ? (value as Partial<Record<keyof Appearance, unknown>>)
        : {};
    const saved =
      preferences.motion === "reduced"
        ? { ...preferences, motion: "none" }
        : preferences;
    const settings = Object.keys(appearanceOptions) as AppearanceSetting[];

    const appearance = Object.fromEntries(
      settings.map((key) => [
        key,
        appearanceOptions[key].find(
          (option) =>
            option.id === saved[key] &&
            (!("available" in option) || option.available),
        )?.id ?? defaultAppearance[key],
      ]),
    ) as Appearance;
    if (
      typeof saved.customColor === "string" &&
      /^#[0-9a-f]{6}$/i.test(saved.customColor)
    ) {
      appearance.customColor = saved.customColor.toLowerCase();
    } else if (appearance.palette === "custom") {
      appearance.palette = defaultAppearance.palette;
    }
    return appearance;
  }

  function loadAppearance(storage?: AppearanceStorage): Appearance {
    try {
      const saved = (storage ?? globalThis.localStorage)?.getItem(storageKey);
      return normalizeAppearance(JSON.parse(saved ?? "null"));
    } catch {
      return normalizeAppearance();
    }
  }

  function applyTheme(
    root: HTMLElement,
    theme: Appearance["theme"],
    systemDark: boolean,
  ) {
    root.dataset.theme = theme;
    root.classList.toggle(
      "dark",
      theme === "system" ? systemDark : theme === "dark",
    );
  }

  function applyAppearance(root: HTMLElement, value: unknown): void {
    const appearance = normalizeAppearance(value);
    const font = appearanceOptions.font.find(
      (option) => option.id === appearance.font && option.available,
    );

    applyTheme(
      root,
      appearance.theme,
      globalThis.matchMedia?.(darkModeQuery).matches ?? false,
    );
    root.dataset.palette = appearance.palette;
    root.dataset.paletteMode = appearance.paletteMode;
    root.style.setProperty("--custom-color", appearance.customColor ?? "");
    root.dataset.font = appearance.font;
    root.dataset.iconSet = appearance.iconSet;
    root.dataset.fontWeight = appearance.fontWeight;
    root.style.setProperty("--app-font-weight", appearance.fontWeight);
    root.dataset.textSize = appearance.textSize;
    root.dataset.density = appearance.density;
    root.dataset.motion = appearance.motion;
    root.dataset.motionPriority = appearance.motionPriority;
    root.lang = appearance.language;

    if (font) {
      root.style.setProperty("--brand-font-sans", `var(${font.cssVariable})`);
    } else {
      root.style.removeProperty("--brand-font-sans");
    }
  }

  return { normalizeAppearance, loadAppearance, applyTheme, applyAppearance };
}

const appearanceConfig = [
  appearanceOptions,
  defaultAppearance,
  appearanceStorageKey,
  darkModeQuery,
] as const;
export const {
  normalizeAppearance,
  loadAppearance,
  applyTheme,
  applyAppearance,
} = appearanceRuntime(...appearanceConfig);

export function initialAppearanceScript(): string {
  return `{
    const runtime = (${appearanceRuntime})(...${JSON.stringify(appearanceConfig)});
    runtime.applyAppearance(document.documentElement, runtime.loadAppearance());
  }`;
}

export function saveAppearance(
  value: unknown,
  storage?: AppearanceStorage,
): Appearance {
  const appearance = normalizeAppearance(value);
  try {
    (storage ?? globalThis.localStorage)?.setItem(
      appearanceStorageKey,
      JSON.stringify(appearance),
    );
  } catch {
    // The current session can still apply the choice when storage is unavailable.
  }
  return appearance;
}
