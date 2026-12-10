import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { StepStatus } from "./step-status";

it("shows count and detail", () => {
  render(<StepStatus type="complete" count="3 of 3 complete" detail="Done" />);
  expect(screen.getByText("3 of 3 complete")).toBeInTheDocument();
  expect(screen.getByText("Done")).toBeInTheDocument();
});
