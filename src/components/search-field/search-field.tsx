import * as React from "react";
import { cn } from "@/lib/utils";
import { Icon } from "@/components/icon";

export interface SearchFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  /** Figma `Placeholder`. Say what can be searched. Also the accessible name unless `aria-label` is set. */
  placeholder?: string;
}

/**
 * Search input with a leading icon. Figma `State=Focus` is the browser focus state.
 *
 * Do: say what can be searched in the placeholder.
 * Don't: use as a general text input.
 * @figma https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=52-657
 */
export const SearchField = React.forwardRef<HTMLInputElement, SearchFieldProps>(function SearchField(
  { placeholder = "Search", className, ...props },
  ref,
) {
  return (
    <label
      data-slot="search-field"
      className={cn(
        "flex w-full items-center gap-8 rounded-8 bg-surface-page px-12 py-10 ring-1 ring-inset ring-border-secondary",
        "focus-within:ring-border-focus",
        className,
      )}
    >
      <Icon icon="magnifying-glass" size={16} color="tertiary" />
      <input
        ref={ref}
        type="search"
        placeholder={placeholder}
        aria-label={props["aria-label"] ?? placeholder}
        className="min-w-0 flex-1 bg-transparent text-text-primary type-body-3-regular outline-none placeholder:text-text-tertiary"
        {...props}
      />
    </label>
  );
});
