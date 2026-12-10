import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { TableHeaderRow } from "./table-header-row";

it("renders column headers", () => {
  render(<table><thead><TableHeaderRow columns={["A", "B"]} /></thead></table>);
  expect(screen.getAllByRole("columnheader").map((c) => c.textContent)).toEqual(["A", "B"]);
});
