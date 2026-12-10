import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { WizardHeader } from "./wizard-header";

it("shows title, close and step progress", () => {
  render(<WizardHeader title="Setup" step={3} totalSteps={4} />);
  expect(screen.getByRole("heading", { name: "Setup" })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Close" })).toBeInTheDocument();
  expect(screen.getByRole("progressbar", { name: "Step 3 of 4" })).toBeInTheDocument();
});
