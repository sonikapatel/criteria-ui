import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { ChatHeader } from "./chat-header";
it("renders the title and the privacy notice", () => {
  render(<ChatHeader title="Weekly Check-In" />);
  expect(screen.getByRole("heading", { name: "Weekly Check-In" })).toBeInTheDocument();
  expect(screen.getByText(/review a summary/)).toBeInTheDocument();
});
