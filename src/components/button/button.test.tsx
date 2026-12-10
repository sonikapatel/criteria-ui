import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Button } from "./button";

describe("Button", () => {
  it("renders the label and defaults to type=button", () => {
    render(<Button label="Continue" />);
    const b = screen.getByRole("button", { name: "Continue" });
    expect(b).toHaveAttribute("type", "button");
    expect(b).toHaveAttribute("data-variant", "primary");
  });
  it("maps Figma props to token classes", () => {
    render(<Button label="Edit" variant="secondary" size="md" shape="pill" />);
    const cls = screen.getByRole("button").className;
    expect(cls).toContain("ring-border-secondary");
    expect(cls).toContain("type-label-2-semibold");
    expect(cls).toContain("rounded-full");
  });
  it("shows icons only when set, hidden from screen readers", () => {
    const { container } = render(<Button label="Send" leadingIcon="paper-plane" showTrailingIcon trailingIcon="chevron-right" />);
    const icons = container.querySelectorAll('[data-slot="icon"]');
    expect(icons).toHaveLength(2);
    icons.forEach((i) => expect(i).toHaveAttribute("aria-hidden", "true"));
  });
  it("respects showLeadingIcon=false", () => {
    const { container } = render(<Button label="Send" leadingIcon="paper-plane" showLeadingIcon={false} />);
    expect(container.querySelector('[data-slot="icon"]')).toBeNull();
  });
  it("does not fire onClick when disabled", async () => {
    const onClick = vi.fn();
    render(<Button label="Go" disabled onClick={onClick} />);
    await userEvent.click(screen.getByRole("button"));
    expect(onClick).not.toHaveBeenCalled();
  });
  it("renders as a link with asChild", () => {
    render(<Button asChild><a href="/next">Next</a></Button>);
    expect(screen.getByRole("link", { name: "Next" })).toHaveAttribute("data-slot", "button");
  });
});
