import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { StepProgress } from "./step-progress";

it("reports the step", () => {
  render(<StepProgress step={2} total={4} />);
  expect(screen.getByRole("progressbar", { name: "Step 2 of 4" })).toHaveAttribute("aria-valuenow", "2");
});
