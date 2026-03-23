import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge class names; later inputs win for conflicting Tailwind utilities.
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
