import * as React from "react";
import { cn } from "@/lib/utils";
import { IconButton } from "@/components/icon-button";

export interface ChatComposerProps extends Omit<React.FormHTMLAttributes<HTMLFormElement>, "onSubmit" | "defaultValue"> {
  /** Figma `Text` (the placeholder). */
  placeholder?: string;
  /** Controlled text. */
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Called with the trimmed text when Send is pressed or Enter is typed. The field then clears (uncontrolled). */
  onSend?: (text: string) => void;
  /** Figma `State=Disabled`: after the check-in closes. Focus and Typing are browser states. */
  disabled?: boolean;
}

/**
 * Message input pinned below the conversation. Send is disabled until there is text.
 *
 * Do: pin to the bottom of the chat column; enable Send only when there is text.
 * Don't: use as a general form field (use Search Field or a text input); hide Send in any state.
 * @figma https://www.figma.com/design/uKAEbgZB4J49d3jKedh4T0/Check-Ins-New?node-id=29-77
 */
export function ChatComposer({
  placeholder = "Add anything else, or send your summary…", value, defaultValue = "", onValueChange, onSend, disabled = false, className, ...props
}: ChatComposerProps) {
  const [inner, setInner] = React.useState(defaultValue);
  const text = value ?? inner;
  const set = (v: string) => {
    if (value === undefined) setInner(v);
    onValueChange?.(v);
  };
  const canSend = !disabled && text.trim().length > 0;
  return (
    <form
      data-slot="chat-composer"
      onSubmit={(e) => {
        e.preventDefault();
        if (!canSend) return;
        onSend?.(text.trim());
        set("");
      }}
      className={cn(
        "flex w-full items-center gap-12 rounded-full bg-surface-page py-8 pr-8 pl-16 ring-1 ring-inset ring-border-secondary",
        "focus-within:ring-2 focus-within:ring-border-focus",
        disabled && "bg-surface-disabled",
        className,
      )}
      {...props}
    >
      <input
        value={text}
        onChange={(e) => set(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        disabled={disabled}
        className="min-w-0 flex-1 bg-transparent text-text-primary type-body-2-regular outline-none placeholder:text-text-tertiary disabled:cursor-not-allowed"
      />
      <IconButton type="submit" icon="arrow-up" label="Send" variant="primary" size="md" disabled={!canSend} className="rounded-full" />
    </form>
  );
}
