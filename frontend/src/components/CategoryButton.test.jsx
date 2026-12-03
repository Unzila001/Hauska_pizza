import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { CategoryButton } from "./CategoryButton";

describe("CategoryButton", () => {
  it("renders its label and calls onClick", () => {
    const onClick = vi.fn();

    render(
      <CategoryButton onClick={onClick}>Vegetarian</CategoryButton>,
    );

    const button = screen.getByRole("button", { name: "Vegetarian" });
    fireEvent.click(button);

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("does not forward the styled active prop to the DOM", () => {
    render(<CategoryButton active>Active category</CategoryButton>);

    const button = screen.getByRole("button", { name: "Active category" });
    expect(button.hasAttribute("active")).toBe(false);
    expect(button.hasAttribute("$active")).toBe(false);
  });
});
