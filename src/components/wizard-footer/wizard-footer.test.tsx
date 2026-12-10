import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { WizardFooter } from "./wizard-footer";

it("hides Back and disables Continue", () => {
  render(<WizardFooter showBack={false} continueDisabled />);
  expect(screen.queryByRole("button", { name: "Back" })).toBeNull();
  expect(screen.getByRole("button", { name: "Continue" })).toBeDisabled();
});
