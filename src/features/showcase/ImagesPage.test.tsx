import { beforeAll, describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { MockLocaleProvider } from "@/test/helpers";
import { initI18n } from "@/i18n";
import ImagesPage from "./ImagesPage";

beforeAll(async () => {
  await initI18n("en");
});

describe("ImagesPage", () => {
  it("renders the image variants", () => {
    render(
      <ThemeProvider>
        <MockLocaleProvider>
          <ImagesPage />
        </MockLocaleProvider>
      </ThemeProvider>
    );
    expect(screen.getByText("Rounded Corners")).toBeInTheDocument();
    expect(screen.getByText("Object Fit")).toBeInTheDocument();
    expect(screen.getByText("Aspect Ratio")).toBeInTheDocument();
    expect(screen.getByText("Hover Zoom")).toBeInTheDocument();
  });
});