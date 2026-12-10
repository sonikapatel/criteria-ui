import { render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { FocusCard } from "./focus-card";

it("shows the menu only with a handler", () => {
  const { rerender } = render(<FocusCard />);
  expect(screen.queryByRole("button", { name: "More options" })).toBeNull();
  rerender(<FocusCard onMenu={vi.fn()} />);
  expect(screen.getByRole("button", { name: "More options" })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Check in with Bo" })).toBeInTheDocument();
});
