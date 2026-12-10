import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { ProjectCard } from "./project-card";

it("renders links and the sign-off", () => {
  render(<ProjectCard links={[{ label: "Library", href: "/lib" }]} signOff="S/O Ana" />);
  expect(screen.getByRole("link", { name: "Library" })).toHaveAttribute("href", "/lib");
  expect(screen.getByText("S/O Ana")).toBeInTheDocument();
});
