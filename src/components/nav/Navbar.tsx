import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Container } from "../common/Container";
import { ThemeToggle } from "./ThemeToggle";
import { scrollBehavior, scrollToId } from "../../lib/scroll";
import profile from "../../data/profile.json";

interface NavItem {
  name: string;
  /** Section id on the home page. */
  section: string;
  /** Where the link goes when you're not on the home page. */
  route?: string;
}

const navItems: NavItem[] = [
  { name: "Projects", section: "projects" },
  { name: "Experience", section: "experience" },
  { name: "Certifications", section: "certifications" },
  { name: "Writing", section: "writing", route: "/blog" },
  { name: "Contact", section: "contact" },
];

// Hover lifts the link onto the wash with full-contrast text; the section in view
// keeps ink text and a 2px accent rule along the bottom edge of the bar.
const linkBase =
  "relative rounded-md px-2.5 py-1.5 text-sm transition-colors duration-150 hover:bg-hover hover:text-ink";
const activeMark =
  "after:absolute after:inset-x-2.5 after:-bottom-[12px] after:h-0.5 after:rounded-full after:bg-accent";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === "/";

  // Hairline under the bar once the page moves, and which section is in view.
  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      setScrolled(window.scrollY > 8);
      if (!isHome) return;
      const probe = 120;
      let current: string | null = null;
      for (const item of navItems) {
        const el = document.getElementById(item.section);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= probe && r.bottom > probe) current = item.section;
      }
      // The last section is often too short to reach the probe line: at the very
      // bottom of the page, it's the one in view.
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      if (atBottom) {
        const last = [...navItems]
          .reverse()
          .find((i) => document.getElementById(i.section));
        if (last) current = last.section;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [isHome]);

  // Mobile menu: close on Escape or a tap outside, return focus to the toggle.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!menuRef.current?.contains(t) && !toggleRef.current?.contains(t))
        setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  useEffect(() => setOpen(false), [location.pathname]);

  const go = (item: NavItem) => {
    setOpen(false);
    if (isHome) scrollToId(item.section);
    else if (item.route) navigate(item.route);
    else navigate(`/#${item.section}`);
  };

  const isActive = (item: NavItem) =>
    isHome
      ? active === item.section
      : !!item.route && location.pathname.startsWith(item.route);

  const itemClass = (item: NavItem) =>
    `${linkBase} ${isActive(item) ? `text-ink ${activeMark}` : "text-muted"}`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[box-shadow] duration-200 ${
        open ? "bg-canvas" : "bg-canvas/85 backdrop-blur-sm"
      } ${scrolled || open ? "shadow-[0_1px_0_var(--line)]" : ""}`}
    >
      <Container size="lg">
        <nav
          aria-label="Primary"
          className="flex h-14 items-center justify-between"
        >
          <Link
            to="/"
            onClick={() =>
              isHome && window.scrollTo({ top: 0, behavior: scrollBehavior() })
            }
            className="-ml-1 rounded-md px-1 py-1 text-[15px] font-semibold tracking-tight text-ink"
          >
            {profile.name}
          </Link>

          <div className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <button
                key={item.section}
                type="button"
                onClick={() => go(item)}
                aria-current={isActive(item) ? "location" : undefined}
                className={itemClass(item)}
              >
                {item.name}
              </button>
            ))}
            <a
              href={profile.resume}
              target="_blank"
              rel="noopener"
              className={`${linkBase} text-muted`}
            >
              Resume
              <span className="sr-only"> (PDF, opens in a new tab)</span>
            </a>
            <span className="mx-2 h-4 w-px bg-line" aria-hidden="true" />
            <ThemeToggle />
          </div>

          <div className="flex items-center gap-1 md:hidden">
            <ThemeToggle />
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="rounded-md p-2 text-muted transition-colors hover:bg-hover hover:text-ink"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        <div
          id="mobile-menu"
          ref={menuRef}
          hidden={!open}
          className="border-t border-line pb-4 pt-2 md:hidden"
        >
          <ul className="flex flex-col">
            {navItems.map((item) => (
              <li key={item.section}>
                <button
                  type="button"
                  onClick={() => go(item)}
                  aria-current={isActive(item) ? "location" : undefined}
                  className={`-mx-3 flex w-[calc(100%+1.5rem)] items-center justify-between rounded-md px-3 py-3 text-left text-base transition-colors hover:bg-hover hover:text-ink ${
                    isActive(item) ? "text-ink" : "text-muted"
                  }`}
                >
                  {item.name}
                  {isActive(item) && (
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                  )}
                </button>
              </li>
            ))}
            <li>
              <a
                href={profile.resume}
                target="_blank"
                rel="noopener"
                className="-mx-3 block rounded-md px-3 py-3 text-base text-ink transition-colors hover:bg-hover"
              >
                Resume (PDF)
                <span className="sr-only">, opens in a new tab</span>
              </a>
            </li>
          </ul>
        </div>
      </Container>
    </header>
  );
}
