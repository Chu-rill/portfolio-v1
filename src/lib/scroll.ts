const NAV_OFFSET = 80; // height of the fixed navbar

/** "smooth", unless the visitor has asked their OS to reduce motion. */
export function scrollBehavior(): ScrollBehavior {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
}

export function scrollToId(id: string, behavior: ScrollBehavior = scrollBehavior()) {
  const element = document.getElementById(id);
  if (!element) return;
  const top = element.getBoundingClientRect().top + window.scrollY - NAV_OFFSET;
  window.scrollTo({ top, behavior });
}
