import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { GreetingHeader } from "./greeting-header";

it("renders the greeting as the page heading", () => {
  render(<GreetingHeader title="Hi Amy!" />);
  expect(screen.getByRole("heading", { level: 1, name: "Hi Amy!" })).toBeInTheDocument();
});
