import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { AddProjectSlot } from "./add-project-slot";

it("is a button", async () => {
  const onClick = vi.fn();
  render(<AddProjectSlot onClick={onClick} />);
  await userEvent.click(screen.getByRole("button", { name: "Add completed project" }));
  expect(onClick).toHaveBeenCalledOnce();
});
