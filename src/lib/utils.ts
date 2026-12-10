import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";
import tokens from "../../tokens/figma-tokens.json";
import typeStyles from "../../tokens/type-styles.json";

const slug = (s: string) => s.toLowerCase().replace(/ /g, "").replace(/\//g, "-");

/** tailwind-merge taught the Figma token names, so later classes correctly override earlier ones. */
const twMerge = extendTailwindMerge<"type">({
  extend: {
    theme: {
      color: Object.keys(tokens.color).map(slug),
      spacing: tokens.spacing.map(String),
      radius: tokens.radius.map(String),
      shadow: Object.keys(tokens.effect).map(slug),
    },
    classGroups: {
      type: typeStyles.map((t) => t.className),
    },
  },
});

/** Merge class names (clsx + token-aware tailwind-merge). */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
