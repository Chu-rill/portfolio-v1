/** First focusable element on every page: jumps keyboard users past the nav. */
export function SkipLink({
  to = "content",
  label = "Skip to content",
}: {
  to?: string;
  label?: string;
}) {
  return (
    <a
      href={`#${to}`}
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[60] focus:rounded-md focus:bg-ink focus:px-3 focus:py-2 focus:text-sm focus:text-on-ink"
    >
      {label}
    </a>
  );
}
