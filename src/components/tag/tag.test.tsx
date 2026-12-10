import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { Tag } from "./tag";

it("renders label with tone surface", () => {
  render(<Tag tone="neutral" label="S/O Aiyu Chen" />);
  expect(screen.getByText("S/O Aiyu Chen").className).toContain("bg-surface-neutral-hover");
});
