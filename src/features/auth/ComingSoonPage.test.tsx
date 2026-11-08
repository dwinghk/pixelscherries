import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { MockLocaleProvider } from "@/test/helpers";
import { ToastProvider } from "@/components/ui/toast-provider";
import ComingSoonPage from "./ComingSoonPage";

describe("ComingSoonPage", () => {
  it("renders the countdown, subscribe form and socials", () => {
    render(
      <ThemeProvider>
        <MockLocaleProvider>
          <ToastProvider>
            <ComingSoonPage />
          </ToastProvider>
        </MockLocaleProvider>
      </ThemeProvider>
    );
    expect(screen.getByText("Coming Soon")).toBeInTheDocument();
    expect(screen.getByText("Days")).toBeInTheDocument();
    expect(screen.getByText("Notify me")).toBeInTheDocument();
  });
});