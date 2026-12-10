import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { ScoreScale } from "./score-scale";

it("is a radio group that moves with arrow keys", async () => {
  const onValueChange = vi.fn();
  render(<ScoreScale label="Energy" defaultValue={2} onValueChange={onValueChange} />);
  expect(screen.getByRole("radiogroup", { name: "Energy" })).toBeInTheDocument();
  expect(screen.getByRole("radio", { name: "2" })).toBeChecked();
  screen.getByRole("radio", { name: "2" }).focus();
  await userEvent.keyboard("{ArrowRight}");
  expect(onValueChange).toHaveBeenLastCalledWith(3);
  expect(screen.getByRole("radio", { name: "3" })).toHaveFocus();
});
