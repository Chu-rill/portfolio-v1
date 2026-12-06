import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyEmailProps {
  email: string;
  /** id of the visible element holding the address, selected when the clipboard is unavailable */
  targetId: string;
  className?: string;
  label?: string;
}

type CopyState = "idle" | "copied" | "manual";

const isMac = () =>
  typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.userAgent);

// Copies the address and confirms inline. Where the clipboard is unavailable
// (insecure context, locked-down browser) it selects the visible address instead,
// so the visitor can still copy it by hand.
export function CopyEmail({
  email,
  targetId,
  className = "btn-secondary",
  label = "Copy email",
}: CopyEmailProps) {
  const [state, setState] = useState<CopyState>("idle");
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const reset = () => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState("idle"), 2400);
  };

  const selectFallback = () => {
    const node = document.getElementById(targetId);
    if (node) {
      const range = document.createRange();
      range.selectNodeContents(node);
      const sel = window.getSelection();
      sel?.removeAllRanges();
      sel?.addRange(range);
    }
    setState("manual");
    reset();
  };

  const copy = async () => {
    try {
      if (!navigator.clipboard) throw new Error("no clipboard");
      await navigator.clipboard.writeText(email);
      setState("copied");
      reset();
    } catch {
      selectFallback();
    }
  };

  return (
    <button type="button" onClick={copy} className={className}>
      {state === "copied" ? (
        <Check className="h-4 w-4" aria-hidden="true" />
      ) : (
        <Copy className="h-4 w-4" aria-hidden="true" />
      )}
      <span aria-live="polite">
        {state === "copied"
          ? "Copied"
          : state === "manual"
            ? `Selected, press ${isMac() ? "⌘C" : "Ctrl+C"}`
            : label}
      </span>
    </button>
  );
}
