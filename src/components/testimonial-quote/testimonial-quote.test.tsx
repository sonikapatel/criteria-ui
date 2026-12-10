import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { TestimonialQuote } from "./testimonial-quote";

it("renders quote and attribution", () => {
  render(<TestimonialQuote quote="Great" attribution="Sam" />);
  expect(screen.getByRole("figure")).toHaveTextContent("Great");
  expect(screen.getByText("Sam")).toBeInTheDocument();
});
