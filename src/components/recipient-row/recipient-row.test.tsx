import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { RecipientRow } from "./recipient-row";

it("says whether check-ins are on", () => {
  const { rerender } = render(<table><tbody><RecipientRow name="Pam" /></tbody></table>);
  expect(screen.getByRole("img", { name: "Check-ins on" })).toBeInTheDocument();
  rerender(<table><tbody><RecipientRow name="Pam" enabled={false} /></tbody></table>);
  expect(screen.getByText("Check-ins off")).toBeInTheDocument();
});
