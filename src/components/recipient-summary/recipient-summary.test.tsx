import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { RecipientSummary } from "./recipient-summary";

it("shows count, ring and action", () => {
  render(<RecipientSummary count="5 Employees" detail="10% of users" progress={10} />);
  expect(screen.getByText("5 Employees")).toBeInTheDocument();
  expect(screen.getByRole("progressbar", { name: "10% of users" })).toHaveAttribute("aria-valuenow", "10");
  expect(screen.getByRole("button", { name: "View Recipients" })).toBeInTheDocument();
});
