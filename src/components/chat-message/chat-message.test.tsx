import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { ChatMessage } from "./chat-message";

it("renders user messages as a right-aligned bubble", () => {
  render(<ChatMessage sender="user" message="Hi Bo" />);
  const root = screen.getByText("Hi Bo").parentElement!;
  expect(root).toHaveAttribute("data-sender", "user");
  expect(root.className).toContain("justify-end");
});
