import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { ChartCard } from "./chart-card";

it("renders title, chart slot and summary", () => {
  render(<ChartCard title="Trends" summaryOverline="Past month" summary="Mood is up."><div>chart</div></ChartCard>);
  expect(screen.getByRole("heading", { name: "Trends" })).toBeInTheDocument();
  expect(screen.getByText("chart")).toBeInTheDocument();
  expect(screen.getByText("Mood is up.")).toBeInTheDocument();
});
