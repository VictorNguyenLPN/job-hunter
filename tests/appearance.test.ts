import { runInNewContext } from "node:vm";
import { describe, expect, it, vi } from "vitest";
import {
  appearanceOptions,
  defaultAppearance,
  initialAppearanceScript,
  loadAppearance,
  saveAppearance,
} from "../assets/brand/appearance";

describe("initial appearance script", () => {
  it.each([
    { motion: "fade", motionPriority: "off" },
    { motion: "none", motionPriority: "effects" },
  ])(
    "disables animations on first paint for $motion with $motionPriority priority",
    (saved) => {
      const root = {
        dataset: {},
        classList: { toggle: vi.fn() },
        style: { setProperty: vi.fn() },
      };
      const storage = { getItem: () => JSON.stringify(saved) };
      runInNewContext(initialAppearanceScript(), {
        document: { documentElement: root },
        localStorage: storage,
      });
      expect(root.dataset).toMatchObject({ motion: "none" });
      expect(root.dataset).not.toHaveProperty("motionPriority");
      expect(loadAppearance(storage)).toEqual({
        ...defaultAppearance,
        motion: "none",
      });
    },
  );

  it("applies saved preferences before React loads, including system dark mode", () => {
    const root = {
      dataset: {},
      lang: "",
      classList: { toggle: vi.fn() },
      style: { setProperty: vi.fn() },
    };
    const saved = {
      ...defaultAppearance,
      theme: "system",
      palette: "ocean",
      paletteMode: "normal",
      font: "geist",
      iconSet: "phosphor",
      fontWeight: "550",
      textSize: "larger",
      density: "compact",
      motion: "fade",
    };
    runInNewContext(initialAppearanceScript(), {
      document: { documentElement: root },
      localStorage: { getItem: () => JSON.stringify(saved) },
      matchMedia: () => ({ matches: true }),
    });

    const { language, ...settings } = saved;
    expect(root.dataset).toEqual(settings);
    expect(root.lang).toBe(language);
    expect(root.classList.toggle).toHaveBeenCalledWith("dark", true);
    expect(root.style.setProperty).toHaveBeenCalledWith(
      "--brand-font-sans",
      "var(--font-geist)",
    );
    expect(root.style.setProperty).toHaveBeenCalledWith(
      "--app-font-weight",
      "550",
    );
  });
});

describe("loadAppearance", () => {
  it("restores the icon set and falls back to Lucide for unknown or missing sets", () => {
    let stored = "";
    const storage = {
      getItem: () => stored,
      setItem: (_key: string, value: string) => {
        stored = value;
      },
    };
    for (const iconSet of ["lucide", "phosphor", "lobehub", "openai"]) {
      saveAppearance({ iconSet }, storage);
      expect(loadAppearance(storage).iconSet).toBe(iconSet);
    }
    for (const iconSet of [undefined, "obsolete"]) {
      stored = JSON.stringify({ iconSet, font: "geist" });
      expect(loadAppearance(storage)).toMatchObject({
        iconSet: "lucide",
        font: "geist",
      });
    }
  });

  it("uses five text and icon sizes with the default in the middle", () => {
    const sizes = appearanceOptions.textSize;
    expect(sizes.map(({ value }) => value)).toEqual([0, 1, 2, 3, 4]);
    expect(sizes[2].id).toBe(defaultAppearance.textSize);
    for (const { id } of sizes) {
      const saved = loadAppearance({
        getItem: () => JSON.stringify({ textSize: id }),
      });
      expect(saved.textSize).toBe(id);
    }
  });

  it("uses three density levels and defaults to the middle level", () => {
    expect(appearanceOptions.density.map((option) => option.label)).toEqual([
      "Gọn",
      "Tiêu chuẩn",
      "Thoáng",
    ]);
    expect(defaultAppearance.density).toBe("compact");
  });

  it("maps the retired density to the largest remaining level", () => {
    const appearance = loadAppearance({
      getItem: () => JSON.stringify({ density: "comfortable", theme: "dark" }),
    });
    expect(appearance).toEqual({
      ...defaultAppearance,
      theme: "dark",
      density: "default",
    });
  });

  it("round-trips the system preference and display options without pinning a color scheme", () => {
    let stored = "";
    const storage = {
      getItem: () => stored,
      setItem: (_key: string, value: string) => {
        stored = value;
      },
    };
    const preferences = {
      ...defaultAppearance,
      theme: "system",
      palette: "ocean",
      paletteMode: "normal",
      fontWeight: "250",
      textSize: "larger",
      density: "narrow",
      motion: "fade",
    };
    saveAppearance(preferences, storage);
    expect(loadAppearance(storage)).toEqual(preferences);
  });

  it("preserves the selected motion style for older active priorities", () => {
    for (const [motion, motionPriority] of [
      ["fade", "performance"],
      ["smooth", "effects"],
    ]) {
      const appearance = loadAppearance({
        getItem: () => JSON.stringify({ motion, motionPriority }),
      });
      expect(appearance).toEqual({ ...defaultAppearance, motion });
    }
  });

  it("maps legacy motion preferences and preserves the small text size", () => {
    for (const [old, current] of [
      ["reduced", "none"],
      ["system", "smooth"],
    ]) {
      const appearance = loadAppearance({
        getItem: () => JSON.stringify({ motion: old, textSize: "small" }),
        setItem: () => {},
      });
      expect(appearance.motion).toBe(current);
      expect(appearance.textSize).toBe("small");
    }
  });

  it("keeps the saved theme and palette when older preferences lack display options", () => {
    const appearance = loadAppearance({
      getItem: () => '{"theme":"dark","palette":"job-hunter","font":"geist"}',
      setItem: () => {},
    });
    expect(appearance).toEqual({
      ...defaultAppearance,
      theme: "dark",
      palette: "job-hunter",
      font: "geist",
    });
  });

  it("uses the default palette for new visits and keeps a saved Job Hunter palette", () => {
    const storage = { getItem: () => null, setItem: () => {} };

    expect(loadAppearance(storage).palette).toBe("default");
    expect(loadAppearance(storage).paletteMode).toBe("full");
    expect(
      loadAppearance({ ...storage, getItem: () => '{"palette":"job-hunter"}' })
        .palette,
    ).toBe("job-hunter");
  });

  it("keeps the full palette for older settings and ignores unknown modes", () => {
    for (const paletteMode of [undefined, "obsolete"]) {
      const appearance = loadAppearance({
        getItem: () => JSON.stringify({ palette: "sage", paletteMode }),
        setItem: () => {},
      });
      expect(appearance).toMatchObject({
        palette: "sage",
        paletteMode: "full",
      });
    }
  });

  it("restores the custom swatch before hydration and remembers it across preset changes", () => {
    let stored = "";
    const storage = {
      getItem: () => stored,
      setItem: (_key: string, value: string) => {
        stored = value;
      },
    };
    const selected = saveAppearance(
      { palette: "custom", customColor: "#Aa77BB", paletteMode: "normal" },
      storage,
    );
    const root = {
      dataset: {},
      classList: { toggle: vi.fn() },
      style: { setProperty: vi.fn() },
    };
    runInNewContext(initialAppearanceScript(), {
      document: { documentElement: root },
      localStorage: storage,
    });
    expect(root.dataset).toMatchObject({
      palette: "custom",
      paletteMode: "normal",
    });
    expect(root.style.setProperty).toHaveBeenCalledWith(
      "--custom-color",
      "#aa77bb",
    );
    saveAppearance({ ...selected, palette: "teal" }, storage);
    expect(loadAppearance(storage)).toMatchObject({
      palette: "teal",
      paletteMode: "normal",
      customColor: "#aa77bb",
    });
  });

  it("rejects invalid custom colors without resetting other preferences", () => {
    for (const customColor of [
      undefined,
      "#123",
      "red",
      "url(x)",
      "#ffeedd;",
    ]) {
      expect(
        saveAppearance(
          { palette: "custom", customColor, theme: "dark" },
          {
            getItem: () => null,
            setItem: () => {},
          },
        ),
      ).toEqual({ ...defaultAppearance, theme: "dark" });
    }
  });

  it("keeps the saved theme when other preferences are obsolete", () => {
    const appearance = loadAppearance({
      getItem: () =>
        JSON.stringify({
          theme: "dark",
          palette: "obsolete",
          font: "obsolete-font",
          fontWeight: "invalid",
        }),
      setItem: () => {},
    });

    expect(appearance).toEqual({ ...defaultAppearance, theme: "dark" });
    expect(appearance.fontWeight).toBe("400");
  });

  it("restores the defaults when browser storage contains invalid JSON", () => {
    const appearance = loadAppearance({
      getItem: () => "{",
      setItem: () => {},
    });

    expect(appearance).toEqual(defaultAppearance);
  });

  it("defaults to OpenAI Sans and keeps a saved Geist preference", () => {
    const storage = { getItem: () => null, setItem: () => {} };

    expect(loadAppearance(storage).font).toBe("openai-sans");
    expect(
      loadAppearance({ ...storage, getItem: () => '{"font":"geist"}' }).font,
    ).toBe("geist");
  });
});
