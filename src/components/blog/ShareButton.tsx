import { useEffect, useId, useRef, useState } from "react";
import { Check, Copy, Linkedin, Share2, Twitter } from "lucide-react";
import { previewImagePath } from "../../lib/parsePost";
import type { BlogPost } from "../../types";

interface ShareButtonProps {
  post: BlogPost;
  /** Open the menu above the button (for use near the bottom of the page). */
  openUpward?: boolean;
  label?: string;
}

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Older browsers / non-secure contexts: fall back to a hidden textarea.
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand("copy");
    textarea.remove();
    return ok;
  }
}

export function ShareButton({
  post,
  openUpward = false,
  label = "Share",
}: ShareButtonProps) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  const url = `${window.location.origin}/blog/${post.slug}`;
  // Same image LinkedIn, X, etc. will show (see previewImagePath).
  const image = previewImagePath(post);
  const canNativeShare =
    typeof navigator !== "undefined" && "share" in navigator;

  useEffect(() => {
    if (!open) return;
    copyRef.current?.focus();

    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  const handleCopy = async () => {
    if (await copyText(url)) setCopied(true);
  };

  const handleNativeShare = async () => {
    try {
      await navigator.share({ title: post.title, text: post.description, url });
      setOpen(false);
    } catch {
      // The user closed the share sheet; nothing to do.
    }
  };

  const shareText = encodeURIComponent(post.title);
  const shareUrl = encodeURIComponent(url);
  const socialLinks = [
    {
      name: "X",
      icon: Twitter,
      href: `https://x.com/intent/post?text=${shareText}&url=${shareUrl}`,
    },
    {
      name: "LinkedIn",
      icon: Linkedin,
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`,
    },
  ];

  const itemClass =
    "hit inline-flex items-center justify-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors";

  return (
    <div
      ref={rootRef}
      className="relative"
      onBlur={(event) => {
        // Close when keyboard focus moves to something outside the button and its menu.
        // (A click on blank space inside the menu blurs with no target; outside clicks
        // are handled by the pointerdown listener.)
        const next = event.relatedTarget as Node | null;
        if (open && next && !rootRef.current?.contains(next)) setOpen(false);
      }}
    >
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls={menuId}
        className="btn-secondary !py-1.5 !px-3"
      >
        <Share2 className="h-4 w-4" aria-hidden="true" />
        {label}
      </button>

      {open && (
        <div
          id={menuId}
          role="dialog"
          aria-label="Share this post"
          className={`popover pop absolute right-0 z-40 w-[min(22rem,calc(100vw-2rem))] p-4 ${
            openUpward ? "bottom-full mb-2 [--pop-from:4px]" : "top-full mt-2"
          }`}
        >
          {/* Preview: roughly what LinkedIn, X, Slack, etc. show for this link */}
          <p className="mb-2 text-xs text-muted">Link preview</p>
          <div className="overflow-hidden rounded-md ring-1 ring-line">
            {imageFailed ? (
              <div className="flex aspect-[1200/630] items-center bg-wash p-4">
                <span className="line-clamp-3 text-lg font-semibold text-ink">
                  {post.title}
                </span>
              </div>
            ) : (
              <img
                src={image}
                alt=""
                width={1200}
                height={630}
                onError={() => setImageFailed(true)}
                className="aspect-[1200/630] w-full bg-wash object-cover"
              />
            )}
            <div className="border-t border-line bg-wash px-3 py-2">
              <p className="text-xs text-muted">{window.location.host}</p>
              <p className="truncate text-sm font-medium text-ink">
                {post.title}
              </p>
              <p className="line-clamp-2 text-xs text-muted">
                {post.description}
              </p>
            </div>
          </div>

          {/* Copy link */}
          <div className="mt-4 flex items-center gap-2 rounded-md p-1 pl-3 ring-1 ring-line">
            <span
              className="flex-1 truncate font-mono text-xs text-muted"
              title={url}
            >
              {url.replace(/^https?:\/\//, "")}
            </span>
            <button
              ref={copyRef}
              type="button"
              onClick={handleCopy}
              className="btn-primary shrink-0 !px-3 !py-1.5"
            >
              {copied ? (
                <Check className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Copy className="h-4 w-4" aria-hidden="true" />
              )}
              {copied ? "Copied" : "Copy link"}
            </button>
          </div>
          {/* Announce the copy for screen readers */}
          <span className="sr-only" aria-live="polite">
            {copied ? "Link copied to clipboard" : ""}
          </span>

          <div
            className={`mt-2 grid gap-2 ${canNativeShare ? "grid-cols-3" : "grid-cols-2"}`}
          >
            {socialLinks.map(({ name, icon: Icon, href }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={`${itemClass} text-ink ring-1 ring-line hover:bg-hover`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {name}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ))}
            {canNativeShare && (
              <button
                type="button"
                onClick={handleNativeShare}
                className={`${itemClass} text-ink ring-1 ring-line hover:bg-hover`}
              >
                <Share2 className="h-4 w-4" aria-hidden="true" />
                More
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
