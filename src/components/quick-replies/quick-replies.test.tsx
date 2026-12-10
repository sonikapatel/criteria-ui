import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { QuickReplies } from "./quick-replies";

it("sends the chosen reply and caps at three", async () => {
  const onSelect = vi.fn();
  render(<QuickReplies replies={["a", "b", "c", "d"]} onSelect={onSelect} />);
  expect(screen.getAllByRole("button")).toHaveLength(3);
  await userEvent.click(screen.getByRole("button", { name: "b" }));
  expect(onSelect).toHaveBeenCalledWith("b");
});
