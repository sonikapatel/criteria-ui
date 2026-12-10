import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { SetupStatusPanel } from "./setup-status-panel";

it("keeps Launch disabled until every step has a value", () => {
  const { rerender } = render(<SetupStatusPanel steps={[{ label: "A", value: "1" }, { label: "B" }]} />);
  expect(screen.getByRole("button", { name: "Launch Check-Ins" })).toBeDisabled();
  expect(screen.getByText("—")).toBeInTheDocument();
  rerender(<SetupStatusPanel steps={[{ label: "A", value: "1" }, { label: "B", value: "2" }]} />);
  expect(screen.getByRole("button", { name: "Launch Check-Ins" })).toBeEnabled();
});
