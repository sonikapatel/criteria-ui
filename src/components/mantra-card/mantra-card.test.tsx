import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { MantraCard } from "./mantra-card";

it("shows the pager position", () => {
  render(<MantraCard page={2} />);
  expect(screen.getByRole("img", { name: "Step 2 of 3" })).toBeInTheDocument();
});
