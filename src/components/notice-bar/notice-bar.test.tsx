import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { NoticeBar } from "./notice-bar";

it("shows the private badge", () => {
  render(<NoticeBar privacy="private" />);
  expect(screen.getByText("Private")).toBeInTheDocument();
});
