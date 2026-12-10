import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { MetricTile } from "./metric-tile";

it("colors the trend by direction", () => {
  render(<MetricTile metric="Completion" value="72%" trend="down" trendLabel="▼ 3% vs last week" />);
  expect(screen.getByText("▼ 3% vs last week").className).toContain("text-text-error");
});
