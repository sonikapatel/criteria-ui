import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { ThreadDivider } from "./thread-divider";

it("shows the label", () => {
  render(<ThreadDivider label="Tuesday" />);
  expect(screen.getByText("Tuesday")).toBeInTheDocument();
});
