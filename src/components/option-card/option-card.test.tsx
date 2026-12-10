import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { OptionCard } from "./option-card";

it("selects from the card and exposes a radio", async () => {
  const onSelect = vi.fn();
  render(<OptionCard title="CSV Upload" description="Upload a file" onSelect={onSelect} />);
  await userEvent.click(screen.getByText("Upload a file"));
  expect(onSelect).toHaveBeenCalledOnce();
  expect(screen.getByRole("radio", { name: "CSV Upload" })).not.toBeChecked();
});
it("labels the button Selected when selected", () => {
  render(<OptionCard selected />);
  expect(screen.getByRole("button", { name: "Selected" })).toBeInTheDocument();
  expect(screen.getByRole("radio")).toBeChecked();
});
