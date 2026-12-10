import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { SelectionPanel } from "./selection-panel";

it("lists items under the heading", () => {
  render(<SelectionPanel heading="Executives" items={["Ana", "Bo"]} />);
  expect(screen.getByRole("region", { name: "Executives" })).toBeInTheDocument();
  expect(screen.getAllByRole("listitem")).toHaveLength(2);
});
