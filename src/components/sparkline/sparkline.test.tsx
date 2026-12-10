import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { Sparkline } from "./sparkline";

it("derives the trend from data and exposes a label", () => {
  render(<Sparkline data={[5, 4, 2]} label="Falling" />);
  expect(screen.getByRole("img", { name: "Falling" })).toHaveAttribute("data-trend", "down");
});
