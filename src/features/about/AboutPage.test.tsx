import { beforeAll, describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { ToastProvider } from "@/components/ui/toast-provider";
import { MockLocaleProvider } from "@/test/helpers";
import { initI18n } from "@/i18n";
import AboutPage from "./AboutPage";

beforeAll(async () => {
  await initI18n("en");
});

function renderPage() {
  return render(
    <ThemeProvider>
      <MockLocaleProvider>
        <ToastProvider>
          <AboutPage />
        </ToastProvider>
      </MockLocaleProvider>
    </ThemeProvider>
  );
}

describe("AboutPage", () => {
  it("renders the hero, story, services and contact sections", () => {
    renderPage();

    for (const heading of ["We do things differently", "Our Story", "Our Services", "Contact Us"]) {
      expect(screen.getByText(heading)).toBeInTheDocument();
    }
  });

  it("renders the contact form fields", () => {
    renderPage();

    expect(screen.getByLabelText("Full Name")).toBeInTheDocument();
    expect(screen.getByLabelText("Email")).toBeInTheDocument();
    expect(screen.getByLabelText("Phone")).toBeInTheDocument();
    expect(screen.getByLabelText("Message")).toBeInTheDocument();
  });

  it("confirms submission with a toast and clears the form", async () => {
    const user = userEvent.setup();
    renderPage();

    const name = screen.getByLabelText("Full Name");
    await user.type(name, "Ada Lovelace");
    await user.type(screen.getByLabelText("Email"), "ada@example.com");
    await user.type(screen.getByLabelText("Message"), "Hello there");
    await user.click(screen.getByRole("button", { name: "Send Message" }));

    expect(screen.getByText("Thanks! We'll be in touch shortly.")).toBeInTheDocument();
    expect(name).toHaveValue("");
  });

  it("shows validation errors", async () => {
    const user = userEvent.setup();
    renderPage();

    await user.click(screen.getByRole("button", { name: "Send Message" }));

    expect(screen.getByText("Name is required")).toBeInTheDocument();
    expect(screen.getByText("Enter a valid email")).toBeInTheDocument();
    expect(screen.getByText("Message is required")).toBeInTheDocument();
  });
});
