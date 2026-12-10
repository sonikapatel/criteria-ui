import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { IconLabelItem } from "./icon-label-item";

it("shows the label", () => {
  render(<IconLabelItem label="Grow skills" icon="rocket" />);
  expect(screen.getByText("Grow skills")).toBeInTheDocument();
});
