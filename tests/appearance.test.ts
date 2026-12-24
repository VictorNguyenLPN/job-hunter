import { describe, expect, it } from "vitest";
import { defaultAppearance, loadAppearance } from "../assets/brand/appearance";

describe("loadAppearance", () => {
  it("uses the default palette for new visits and keeps a saved Job Hunter palette", () => {
    const storage = { getItem: () => null, setItem: () => {} };

    expect(loadAppearance(storage).palette).toBe("default");
    expect(
      loadAppearance({ ...storage, getItem: () => '{"palette":"job-hunter"}' })
        .palette,
    ).toBe("job-hunter");
  });

  it("keeps the saved theme when other preferences are obsolete", () => {
    const appearance = loadAppearance({
      getItem: () =>
        JSON.stringify({
          theme: "dark",
          palette: "obsolete",
          font: "obsolete-font",
        }),
      setItem: () => {},
    });

    expect(appearance).toEqual({ ...defaultAppearance, theme: "dark" });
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
