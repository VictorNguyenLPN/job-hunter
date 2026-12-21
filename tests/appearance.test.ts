import { describe, expect, it } from "vitest";
import { defaultAppearance, loadAppearance } from "../assets/brand/appearance";

describe("loadAppearance", () => {
  it("keeps the saved theme when other preferences are obsolete or unavailable", () => {
    const appearance = loadAppearance({
      getItem: () =>
        JSON.stringify({
          theme: "dark",
          palette: "obsolete",
          font: "openai-sans",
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
});
