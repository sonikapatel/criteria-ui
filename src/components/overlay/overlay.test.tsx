import { render } from "@testing-library/react";
import { expect, it } from "vitest";
import { Overlay } from "./overlay";

it("uses the inverse surface at 50%", () => {
  const { container } = render(<Overlay />);
  expect(container.firstElementChild!.className).toContain("bg-surface-inverse/50");
});
