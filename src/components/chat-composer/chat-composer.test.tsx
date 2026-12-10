import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { ChatComposer } from "./chat-composer";

it("enables Send only with text, sends and clears", async () => {
  const onSend = vi.fn();
  render(<ChatComposer placeholder="Message" onSend={onSend} />);
  const send = screen.getByRole("button", { name: "Send" });
  expect(send).toBeDisabled();
  await userEvent.type(screen.getByRole("textbox", { name: "Message" }), "  hello {Enter}");
  expect(onSend).toHaveBeenCalledWith("hello");
  expect(screen.getByRole("textbox")).toHaveValue("");
});
