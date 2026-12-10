import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { PersonHeader } from "./person-header";

it("shows name and status", () => {
  render(<PersonHeader name="Ana" status="at-risk" />);
  expect(screen.getByRole("heading", { name: "Ana" })).toBeInTheDocument();
  expect(screen.getByText("At risk")).toBeInTheDocument();
});
