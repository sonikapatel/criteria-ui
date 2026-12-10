import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { SectionCard } from "./section-card";

it("renders title, footer link and slot content", () => {
  render(<SectionCard title="Energy" detail="Two blockers" linkLabel="More details" linkHref="/x"><div>chart</div></SectionCard>);
  expect(screen.getByRole("heading", { name: "Energy" })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "More details" })).toHaveAttribute("href", "/x");
  expect(screen.getByText("chart")).toBeInTheDocument();
});
