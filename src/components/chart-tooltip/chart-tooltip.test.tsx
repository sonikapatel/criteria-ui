import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { ChartTooltip } from "./chart-tooltip";

it("shows the action button only when labelled", () => {
  const { rerender } = render(<ChartTooltip title="Week" />);
  expect(screen.queryByRole("button")).toBeNull();
  rerender(<ChartTooltip title="Week" actionLabel="View check-in" />);
  expect(screen.getByRole("button", { name: "View check-in" })).toBeInTheDocument();
});
