import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { StatusLabel } from "./status-label";

it("shows the Figma label for the status", () => {
  render(<StatusLabel status="at-risk" />);
  expect(screen.getByText("At risk")).toBeVisible();
});
it("keeps the text for screen readers when the label is hidden", () => {
  render(<StatusLabel status="off-track" showLabel={false} />);
  expect(screen.getByText("Off track")).toHaveClass("sr-only");
});
