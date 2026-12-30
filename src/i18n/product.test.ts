import { beforeAll, describe, expect, it } from "vitest";
import { initI18n } from "./index";

beforeAll(async () => {
  await initI18n("en");
});

describe("product translations", () => {
  it("exposes the product namespaces in English", async () => {
    await initI18n("en");
    const { default: i18n } = await import("i18next");
    expect(i18n.t("today.title")).toBe("Today");
    expect(i18n.t("common.roleShopAdmin")).toBe("Shop admin");
    expect(i18n.t("nav.sectionWorkspace")).toBe("Workspace");
    expect(i18n.t("auth.signInButton")).toBe("Sign in");
  });

  it("exposes the product namespaces in Traditional Chinese", async () => {
    await initI18n("zh");
    const { default: i18n } = await import("i18next");
    expect(i18n.t("nav.today")).toBe("今日");
    expect(i18n.t("today.title")).toBe("今日");
    expect(i18n.t("auth.signInButton")).toBe("登入");
    expect(i18n.t("common.roleStaff")).toBe("員工");
  });

  it("keeps the legacy template keys still used by pages in the tree", async () => {
    const { default: i18n } = await import("i18next");
    await initI18n("en");
    expect(i18n.t("nav.sales")).toBe("Sales overview");
    expect(i18n.t("nav.components")).toBe("Components");
    expect(i18n.t("dashboards.projects")).toBe("Projects");
  });
});
