import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { SideNavigation } from "./side-navigation";

it("marks the current item and toggles mode", async () => {
  const onModeChange = vi.fn();
  render(<SideNavigation mode="expanded" value="team" onModeChange={onModeChange} />);
  expect(screen.getByRole("navigation", { name: "Main" })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Team" })).toHaveAttribute("aria-current", "page");
  await userEvent.click(screen.getByRole("button", { name: "Collapse navigation" }));
  expect(onModeChange).toHaveBeenCalledWith("collapsed");
});
it("renders links when items have href", () => {
  render(<SideNavigation items={[{ value: "a", label: "Home", icon: "gear", href: "/home" }]} />);
  expect(screen.getByRole("link", { name: "Home" })).toHaveAttribute("href", "/home");
});
