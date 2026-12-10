import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { NavItem } from "./nav-item";

it("marks the selected item as the current page", () => {
  render(<NavItem label="Goals" selected />);
  expect(screen.getByRole("button", { name: "Goals" })).toHaveAttribute("aria-current", "page");
});
it("keeps the label as the accessible name when collapsed", () => {
  render(<NavItem label="Check-ins" mode="collapsed" count={3} />);
  expect(screen.getByRole("button", { name: /Check-ins/ })).toHaveAttribute("title", "Check-ins");
  expect(screen.getByText("3")).toBeInTheDocument();
});
it("renders as a link with asChild", () => {
  render(<NavItem asChild label="Home"><a href="/home">Home</a></NavItem>);
  expect(screen.getByRole("link", { name: "Home" })).toHaveAttribute("data-slot", "nav-item");
});
