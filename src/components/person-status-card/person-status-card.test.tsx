import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { PersonStatusCard } from "./person-status-card";

it("matches the sparkline to the status", () => {
  render(<PersonStatusCard status="not-achieving" />);
  expect(screen.getByText("Not achieving")).toBeInTheDocument();
  expect(screen.getByRole("img", { name: /falling/ })).toHaveAttribute("data-trend", "down");
});
