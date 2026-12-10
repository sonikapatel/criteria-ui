import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { TabBar } from "./tab-bar";

const items = [{ value: "week", label: "Week" }, { value: "month", label: "Month" }];
it("selects the first tab by default and reports changes", async () => {
  const onValueChange = vi.fn();
  render(<TabBar items={items} label="Range" onValueChange={onValueChange} />);
  expect(screen.getByRole("tab", { name: "Week" })).toHaveAttribute("aria-selected", "true");
  await userEvent.click(screen.getByRole("tab", { name: "Month" }));
  expect(onValueChange).toHaveBeenCalledWith("month");
  expect(screen.getByRole("tab", { name: "Month" })).toHaveAttribute("aria-selected", "true");
});
