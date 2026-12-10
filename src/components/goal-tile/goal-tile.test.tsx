import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { GoalTile } from "./goal-tile";

it("reflects selection with aria-pressed", () => {
  render(<GoalTile goal="Hiring" selected />);
  expect(screen.getByRole("button", { name: /Hiring/ })).toHaveAttribute("aria-pressed", "true");
});
