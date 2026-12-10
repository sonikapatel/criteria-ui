import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { LineChart } from "./line-chart";

it("draws at most three series with a legend", () => {
  const s = [1, 2, 3, 4].map((n) => ({ label: `S${n}`, data: [1, n] }));
  const { container } = render(<LineChart series={s} label="Trends" />);
  expect(screen.getByRole("img", { name: "Trends" })).toBeInTheDocument();
  expect(container.querySelectorAll("path")).toHaveLength(3);
  expect(screen.queryByText("S4")).toBeNull();
});
