import { beforeAll, describe, expect, it } from "vitest";
import { initI18n } from "./index";
import en from "./en";
import zh from "./zh";

function flattenKeys(value: unknown, prefix = ""): string[] {
  if (!value || typeof value !== "object") return [prefix];
  return Object.entries(value as Record<string, unknown>).flatMap(([key, child]) =>
    flattenKeys(child, prefix ? `${prefix}.${key}` : key)
  );
}

beforeAll(async () => {
  await initI18n("en");
});

describe("product translations", () => {
  it("exposes the product namespaces in English", async () => {
    await initI18n("en");
    const { default: i18n } = await import("i18next");
    expect(i18n.t("today.title")).toBe("Booking");
    expect(i18n.t("common.roleShopAdmin")).toBe("Shop admin");
    expect(i18n.t("nav.sectionWorkspace")).toBe("Workspace");
    expect(i18n.t("auth.signInButton")).toBe("Sign in");
  });

  it("exposes the product namespaces in Traditional Chinese", async () => {
    await initI18n("zh");
    const { default: i18n } = await import("i18next");
    expect(i18n.t("nav.today")).toBe("預約");
    expect(i18n.t("today.title")).toBe("預約");
    expect(i18n.t("auth.signInButton")).toBe("登入");
    expect(i18n.t("common.roleStaff")).toBe("員工");
  });

  it("exposes the inbox copy in English and Traditional Chinese", async () => {
    const { default: i18n } = await import("i18next");
    await initI18n("en");
    expect(i18n.t("inbox.title")).toBe("Inbox");
    expect(i18n.t("inbox.status.delivered")).toBe("Delivered");
    expect(i18n.t("inbox.composer.windowClosedTitle")).toBe("24-hour window closed");

    await initI18n("zh");
    expect(i18n.t("inbox.title")).toBe("收件匣");
    expect(i18n.t("inbox.filters.mine")).toBe("我的");
    expect(i18n.t("inbox.clientPanel.notes.save")).toBe("新增備註");

    await initI18n("en");
  });

  it("keeps English and Traditional Chinese inbox keys in sync", () => {
    expect(flattenKeys(en.inbox).sort()).toEqual(flattenKeys(zh.inbox).sort());
  });

  it("keeps the legacy template keys still used by pages in the tree", async () => {
    const { default: i18n } = await import("i18next");
    await initI18n("en");
    expect(i18n.t("nav.sales")).toBe("Sales overview");
    expect(i18n.t("nav.components")).toBe("Components");
    expect(i18n.t("dashboards.projects")).toBe("Projects");
  });
});
