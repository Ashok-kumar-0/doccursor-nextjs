export function formatDate(value?: string | null): string {
  if (!value) return "No previous visit";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-US", { day: "2-digit", month: "short", year: "numeric" });
}

/** "APT-00003" -> "3". Falls back to the original string if it doesn't look like a formatted id. */
export function extractNumericId(formattedId: string): string {
  const match = formattedId.match(/(\d+)\s*$/);
  if (!match) return formattedId;
  return String(parseInt(match[1], 10));
}
