import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { PageDots } from "./page-dots";

it("describes the position", () => {
  render(<PageDots active={2} />);
  expect(screen.getByRole("img", { name: "Step 2 of 3" })).toBeInTheDocument();
});
