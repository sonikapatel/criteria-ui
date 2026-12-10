import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { SectionHeader } from "./section-header";

it("uses h2 for large and shows the tag", () => {
  render(<SectionHeader size="large" title="Energy" tagLabel="Powered by AI" />);
  expect(screen.getByRole("heading", { level: 2, name: "Energy" })).toBeInTheDocument();
  expect(screen.getByText("Powered by AI")).toBeInTheDocument();
});
it("renders a tab bar", () => {
  render(<SectionHeader tabs={{ label: "Range", items: [{ value: "w", label: "Week" }], defaultValue: "w" }} />);
  expect(screen.getByRole("tablist", { name: "Range" })).toBeInTheDocument();
});
