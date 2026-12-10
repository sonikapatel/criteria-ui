import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { PromoBanner } from "./promo-banner";

it("adds Book demo for managers", () => {
  const { rerender } = render(<PromoBanner />);
  expect(screen.queryByRole("button", { name: "Book demo" })).toBeNull();
  rerender(<PromoBanner audience="manager" />);
  expect(screen.getByRole("button", { name: "Book demo" })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Learn more" })).toBeInTheDocument();
});
