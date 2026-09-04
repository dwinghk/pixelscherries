import { beforeAll, describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { MockLocaleProvider } from "@/test/helpers";
import { initI18n } from "@/i18n";
import LoginPage from "./LoginPage";

beforeAll(async () => {
  await initI18n("en");
});

describe("LoginPage", () => {
  it("validates empty email and shows an error", async () => {
    const user = userEvent.setup();
    render(
      <ThemeProvider>
        <MockLocaleProvider>
          <MemoryRouter>
            <LoginPage />
          </MemoryRouter>
        </MockLocaleProvider>
      </ThemeProvider>
    );
    await user.click(screen.getByRole("button", { name: /sign in/i }));
    expect(await screen.findByText("Invalid email")).toBeInTheDocument();
  });
});
