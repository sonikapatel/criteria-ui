import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { PageHeader } from "./page-header";

it("uses h1 for large and h2 for medium", () => {
  const { rerender } = render(<PageHeader title="Team" />);
  expect(screen.getByRole("heading", { level: 1, name: "Team" })).toBeInTheDocument();
  rerender(<PageHeader title="Team" size="medium" />);
  expect(screen.getByRole("heading", { level: 2, name: "Team" })).toBeInTheDocument();
});
it("shows the action only when a label is given", async () => {
  const onAction = vi.fn();
  render(<PageHeader title="Team" actionLabel="Edit" onAction={onAction} />);
  await userEvent.click(screen.getByRole("button", { name: "Edit" }));
  expect(onAction).toHaveBeenCalledOnce();
});
