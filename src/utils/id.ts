/** Tiny unique-id helper for repeatable form rows (no dependency needed). */
let counter = 0;
export function uid(): string {
  counter += 1;
  return `${Date.now().toString(36)}-${counter}`;
}
