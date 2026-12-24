export const appearanceOptions = {
  theme: [
    { id: "light", label: "Sáng", scheme: "light" },
    { id: "dark", label: "Tối", scheme: "dark" },
  ],
  palette: [
    { id: "default", label: "Mặc định" },
    { id: "job-hunter", label: "Job Hunter" },
  ],
  language: [{ id: "vi", label: "Tiếng Việt" }],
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
} as const;

type Setting = keyof typeof appearanceOptions;

export type Appearance = {
  [Key in Setting]: (typeof appearanceOptions)[Key][number]["id"];
};

export const defaultAppearance = {
  theme: "light",
  palette: "default",
  language: "vi",
  font: "openai-sans",
} as const satisfies Appearance;

const storageKey = "job-hunter:appearance:v1";
type AppearanceStorage = Pick<Storage, "getItem" | "setItem">;

export function normalizeAppearance(value?: unknown): Appearance {
  const saved = value && typeof value === "object"
    ? (value as Partial<Record<Setting, unknown>>)
    : {};
  const settings = Object.keys(appearanceOptions) as Setting[];

  return Object.fromEntries(
    settings.map((key) => [
      key,
      appearanceOptions[key].find(
        (option) =>
          option.id === saved[key] && (!("available" in option) || option.available),
      )?.id ?? defaultAppearance[key],
    ]),
  ) as Appearance;
}

export function loadAppearance(storage?: AppearanceStorage): Appearance {
  try {
    const saved = (storage ?? globalThis.localStorage)?.getItem(storageKey);
    return normalizeAppearance(JSON.parse(saved ?? "null"));
  } catch {
    return normalizeAppearance();
  }
}

export function saveAppearance(value: unknown, storage?: AppearanceStorage): Appearance {
  const appearance = normalizeAppearance(value);
  try {
    (storage ?? globalThis.localStorage)?.setItem(storageKey, JSON.stringify(appearance));
  } catch {
    // The current session can still apply the choice when storage is unavailable.
  }
  return appearance;
}

export function applyAppearance(root: HTMLElement, value: unknown): void {
  const appearance = normalizeAppearance(value);
  const theme = appearanceOptions.theme.find((option) => option.id === appearance.theme);
  const font = appearanceOptions.font.find(
    (option) => option.id === appearance.font && option.available,
  );

  root.classList.toggle("dark", theme?.scheme === "dark");
  root.dataset.palette = appearance.palette;
  root.lang = appearance.language;

  if (font) {
    root.style.setProperty("--brand-font-sans", `var(${font.cssVariable})`);
  } else {
    root.style.removeProperty("--brand-font-sans");
  }
}
