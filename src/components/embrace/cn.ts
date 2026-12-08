/** Tiny className joiner (no tailwind-merge needed for these components). */
export function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}
