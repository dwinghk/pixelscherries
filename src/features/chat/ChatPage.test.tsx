import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { MockLocaleProvider } from "@/test/helpers";
import ChatPage from "./ChatPage";

describe("ChatPage", () => {
  it("renders the conversation list, thread and details", () => {
    render(
      <ThemeProvider>
        <MockLocaleProvider>
          <ChatPage />
        </MockLocaleProvider>
      </ThemeProvider>
    );
    expect(screen.getByText("Waiqi Karaka")).toBeInTheDocument();
    expect(screen.getByText("Suggested Response")).toBeInTheDocument();
    expect(screen.getByText("General")).toBeInTheDocument();
  });
});