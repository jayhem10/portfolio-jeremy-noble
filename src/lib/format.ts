/** Formats a 1-based position as `01`, `02`… */
export function ordinal(position: number): string {
  return String(position).padStart(2, '0')
}
