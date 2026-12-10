import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { ScoreSummaryCard } from "./score-summary-card";
it("review state offers confirm and adjust", async () => {
  const onConfirm = vi.fn();
  render(<ScoreSummaryCard onConfirm={onConfirm} />);
  await userEvent.click(screen.getByRole("button", { name: "Looks right" }));
  expect(onConfirm).toHaveBeenCalled();
  expect(screen.getByRole("button", { name: "Adjust scores" })).toBeInTheDocument();
});
it("confirmed state shows the note and no buttons", () => {
  render(<ScoreSummaryCard state="confirmed" />);
  expect(screen.getByText(/Confirmed by you/)).toBeInTheDocument();
  expect(screen.queryByRole("button")).toBeNull();
});
