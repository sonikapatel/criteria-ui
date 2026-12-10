import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { SettingRow } from "./setting-row";

it("shows the current choice on the button", () => {
  render(<SettingRow title="Reports" actionLabel="2 people" />);
  expect(screen.getByRole("button", { name: "2 people" })).toHaveAttribute("aria-haspopup", "dialog");
});
