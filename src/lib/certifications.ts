import type { Certification } from "../types";

// Parse "YYYY-MM" or "YYYY-MM-DD" as a local date; `new Date("2024-07")` is UTC
// and shows the previous month in western timezones.
export function parseDate(value: string): Date {
  const [y, m = 1, d = 1] = value.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export const monthYear = (value: string) =>
  parseDate(value).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
  });

export function validity(expiryDate: string): string {
  return parseDate(expiryDate) < new Date()
    ? `Expired ${monthYear(expiryDate)}`
    : `Valid until ${monthYear(expiryDate)}`;
}

/** Featured first, then newest first. */
export function sortCertifications(certs: Certification[]): Certification[] {
  return [...certs].sort(
    (a, b) =>
      Number(b.featured) - Number(a.featured) ||
      parseDate(b.issueDate).getTime() - parseDate(a.issueDate).getTime(),
  );
}
