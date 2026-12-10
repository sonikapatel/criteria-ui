import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { ScoreAdjustCard } from "./score-adjust-card";
it("renders a scale per score and the actions", () => {
  render(<ScoreAdjustCard />);
  expect(screen.getAllByRole("radiogroup")).toHaveLength(2);
  expect(screen.getByRole("button", { name: "Save scores" })).toBeInTheDocument();
});
