import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { Badge } from "./badge";

it("maps tone and size to tokens", () => {
  render(<Badge tone="warning" size="md" label="Review before sending" />);
  const el = screen.getByText("Review before sending");
  expect(el.className).toContain("bg-surface-warning");
  expect(el.className).toContain("type-label-2-semibold");
});
