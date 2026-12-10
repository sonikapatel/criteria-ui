import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { IconButton } from "./icon-button";

it("has an accessible name and fires onClick", async () => {
  const onClick = vi.fn();
  render(<IconButton icon="paper-plane" label="Send" onClick={onClick} />);
  await userEvent.click(screen.getByRole("button", { name: "Send" }));
  expect(onClick).toHaveBeenCalledOnce();
});
it("does not fire when disabled", async () => {
  const onClick = vi.fn();
  render(<IconButton icon="xmark" label="Close" variant="ghost" disabled onClick={onClick} />);
  await userEvent.click(screen.getByRole("button", { name: "Close" }));
  expect(onClick).not.toHaveBeenCalled();
});
