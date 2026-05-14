export function formatMonthYear(value: string): string {
  if (!value) return "";
  const [yearStr, monthStr] = value.split("-");
  const year = Number(yearStr);
  const month = Number(monthStr);
  if (!year) return value;
  if (!month) return String(year);
  const date = new Date(year, month - 1, 1);
  return date.toLocaleDateString(undefined, {
    month: "short",
    year: "numeric",
  });
}

export function formatDateRange(
  start: string,
  end: string,
  current?: boolean
): string {
  const startLabel = formatMonthYear(start);
  if (current) return `${startLabel} – Present`;
  const endLabel = formatMonthYear(end);
  if (!startLabel && !endLabel) return "";
  if (!endLabel) return startLabel;
  if (!startLabel) return endLabel;
  return `${startLabel} – ${endLabel}`;
}

export function sanitizeFilename(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

export function uid(prefix = "id"): string {
  return `${prefix}-${Math.random().toString(36).slice(2, 9)}-${Date.now().toString(36)}`;
}
