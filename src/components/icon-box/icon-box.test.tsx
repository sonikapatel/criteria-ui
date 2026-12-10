import { render } from "@testing-library/react";
import { expect, it } from "vitest";
import { IconBox } from "./icon-box";

it("is decorative and tinted by tone", () => {
  const { container } = render(<IconBox tone="success" icon="check" />);
  const box = container.firstElementChild!;
  expect(box).toHaveAttribute("aria-hidden", "true");
  expect(box.className).toContain("bg-surface-success");
});
