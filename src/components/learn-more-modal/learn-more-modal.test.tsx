import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it } from "vitest";
import { LearnMoreModal } from "./learn-more-modal";
it("steps through and closes", async () => {
  render(<LearnMoreModal defaultOpen />);
  expect(screen.getByRole("dialog", { name: /Learn more/ })).toBeInTheDocument();
  expect(screen.queryByRole("button", { name: "Previous step" })).toBeNull();
  await userEvent.click(screen.getByRole("button", { name: "Next step" }));
  expect(screen.getByRole("heading", { name: "Why You Need It" })).toBeInTheDocument();
  await userEvent.click(screen.getByRole("button", { name: "Next step" }));
  expect(screen.getByRole("button", { name: "Start pilot" })).toBeInTheDocument();
  await userEvent.keyboard("{Escape}");
  expect(screen.queryByRole("dialog")).toBeNull();
});
