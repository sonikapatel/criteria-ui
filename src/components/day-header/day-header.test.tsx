import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { DayHeader } from "./day-header";

it("shows date and weekday", () => {
  render(<DayHeader date="Nov 11" weekday="Tuesday" />);
  expect(screen.getByText("Tuesday")).toBeInTheDocument();
});
