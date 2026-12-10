import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it } from "vitest";
import { SetupAccordion } from "./setup-accordion";
it("expands to show the actions", async () => {
  render(<SetupAccordion />);
  const trigger = screen.getByRole("button", { name: /Who receives/ });
  expect(trigger).toHaveAttribute("aria-expanded", "false");
  await userEvent.click(trigger);
  expect(trigger).toHaveAttribute("aria-expanded", "true");
  expect(screen.getByRole("button", { name: "Edit Recipients" })).toBeInTheDocument();
});
