import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it } from "vitest";
import { SearchField } from "./search-field";

it("is a labelled search box", async () => {
  render(<SearchField placeholder="Search people" />);
  const box = screen.getByRole("searchbox", { name: "Search people" });
  await userEvent.type(box, "pam");
  expect(box).toHaveValue("pam");
});
