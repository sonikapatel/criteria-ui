import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { ThreadNote } from "./thread-note";

it("announces the note as a status", () => {
  render(<ThreadNote text="Done" />);
  expect(screen.getByRole("status")).toHaveTextContent("Done");
});
