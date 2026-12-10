import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { SummaryCard } from "./summary-card";

it("shows actions only when pending", () => {
  const { rerender } = render(<SummaryCard recipient="Ana" />);
  expect(screen.getByRole("button", { name: "Send to Ana" })).toBeInTheDocument();
  rerender(<SummaryCard recipient="Ana" status="sent" />);
  expect(screen.queryByRole("button")).toBeNull();
  expect(screen.getByText("Sent to Ana")).toBeInTheDocument();
});
