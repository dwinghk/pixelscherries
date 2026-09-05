import { beforeAll, describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { MockLocaleProvider } from "@/test/helpers";
import { initI18n } from "@/i18n";
import AvatarsPage from "./AvatarsPage";

beforeAll(async () => {
  await initI18n("en");
});

describe("AvatarsPage", () => {
  it("renders the avatar variants", () => {
    render(
      <ThemeProvider>
        <MockLocaleProvider>
          <AvatarsPage />
        </MockLocaleProvider>
      </ThemeProvider>
    );
    expect(screen.getByText("Sizes")).toBeInTheDocument();
    expect(screen.getByText("With Status")).toBeInTheDocument();
    expect(screen.getByText("Avatar Group")).toBeInTheDocument();
    expect(screen.getByText("With Name & Title")).toBeInTheDocument();
  });
});