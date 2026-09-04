import { describe, it, expect, beforeEach } from "vitest";
import { createTranslator } from "./index";

beforeEach(() => localStorage.clear());

describe("i18n", () => {
  it("detects zh and translates a key", async () => {
    const t = await createTranslator("zh");
    expect(t("nav.dashboards")).toBe("仪表板");
  });
  it("returns the key (namespace stripped) when translation is missing", async () => {
    const t = await createTranslator("zh");
    expect(t("nav.doesNotExist")).toBe("doesNotExist");
  });
});
