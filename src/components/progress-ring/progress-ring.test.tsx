import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { ProgressRing } from "./progress-ring";

it("reports progress to assistive tech", () => {
  render(<ProgressRing progress={75} />);
  expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "75");
  expect(screen.getByText("75% complete")).toBeInTheDocument();
});
it("clamps out-of-range values", () => {
  render(<ProgressRing progress={140} showLabel={false} />);
  expect(screen.getByRole("progressbar", { name: "100% complete" })).toHaveAttribute("aria-valuenow", "100");
});
