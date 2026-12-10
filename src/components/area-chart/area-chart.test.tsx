import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { AreaChart } from "./area-chart";

it("shows the tooltip only for the selected point", () => {
  const { rerender } = render(<AreaChart tooltip={{ title: "Week 2" }} />);
  expect(screen.queryByText("Week 2")).toBeNull();
  rerender(<AreaChart selectedIndex={1} tooltip={{ title: "Week 2" }} />);
  expect(screen.getByText("Week 2")).toBeInTheDocument();
});
