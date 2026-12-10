import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { GoalsTrackingCard } from "./goals-tracking-card";
it("renders one tile per goal", () => {
  render(<GoalsTrackingCard />);
  expect(screen.getByText("Design Systems")).toBeInTheDocument();
  expect(screen.getByText("Lead a Team Flex Meeting")).toBeInTheDocument();
});
