import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { AppShell } from "./app-shell";

it("renders navigation and main content", () => {
  render(<AppShell nav="expanded"><p>Hello</p></AppShell>);
  expect(screen.getByRole("navigation", { name: "Main" })).toHaveAttribute("data-mode", "expanded");
  expect(screen.getByRole("main")).toHaveTextContent("Hello");
});
