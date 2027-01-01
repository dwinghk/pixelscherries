import { describe, it, expect } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ToastProvider, useToast } from "./toast-provider";

function Trigger() {
  const { toast } = useToast();
  return <button onClick={() => toast("Saved!")}>fire</button>;
}

describe("ToastProvider", () => {
  it("shows a toast message and auto-dismisses", async () => {
    const user = userEvent.setup();
    render(
      <ToastProvider>
        <Trigger />
      </ToastProvider>
    );
    await user.click(screen.getByText("fire"));
    expect(screen.getByText("Saved!")).toBeInTheDocument();
    await waitFor(() => expect(screen.queryByText("Saved!")).not.toBeInTheDocument(), {
      timeout: 4000,
    });
  });
});
