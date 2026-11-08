import { describe, it, expect } from "vitest";
import type { ComponentProps } from "react";
import { render, screen } from "@testing-library/react";
import { RadioGroup, RadioGroupItem } from "./radio";

function renderItem(props: Omit<ComponentProps<typeof RadioGroupItem>, "value">) {
  return render(
    <RadioGroup defaultValue="a">
      <RadioGroupItem value="a" aria-label="Option A" {...props} />
    </RadioGroup>
  );
}

describe("RadioGroupItem", () => {
  it("fills with the brand colour when checked", () => {
    renderItem({});

    expect(screen.getByRole("radio").className).toContain("data-[state=checked]:bg-primary");
  });

  it("supports a named colour and size", () => {
    renderItem({ color: "info", size: "lg" });

    const item = screen.getByRole("radio");
    expect(item.className).toContain("data-[state=checked]:bg-info");
    expect(item.className).toContain("size-5");
  });

  it("is disabled when requested", () => {
    render(
      <RadioGroup>
        <RadioGroupItem value="a" disabled aria-label="Option A" />
      </RadioGroup>
    );

    expect(screen.getByRole("radio")).toBeDisabled();
  });
});
