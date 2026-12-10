import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { InfoPanel } from "./info-panel";

it("caps items at three", () => {
  render(<InfoPanel items={[1, 2, 3, 4].map((n) => ({ icon: "check" as const, label: `Item ${n}` }))} />);
  expect(screen.getAllByRole("listitem")).toHaveLength(3);
});
