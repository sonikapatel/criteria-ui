import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { Tab } from "./tab";

it("marks the active tab as selected", () => {
  render(<div role="tablist"><Tab label="Week" active /><Tab label="Month" /></div>);
  expect(screen.getByRole("tab", { name: "Week" })).toHaveAttribute("aria-selected", "true");
  expect(screen.getByRole("tab", { name: "Month" })).toHaveAttribute("aria-selected", "false");
});
