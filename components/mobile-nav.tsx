"use client";

import { Suspense, useCallback, useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

import { NavLink } from "@/components/nav-link";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

/** Same look as the desktop navbar links, stacked. */
const mobileLinkClass =
  "block rounded-md border-b-2 border-transparent px-4 py-3 text-[15px] font-medium text-nav-foreground transition-all duration-200 hover:bg-nav-hover hover:text-nav-strong";
const mobileLinkActiveClass = "bg-nav-active font-semibold text-nav-strong border-nav-accent";

/** Width where the horizontal desktop nav takes over (Tailwind `xl`). */
const DESKTOP_QUERY = "(min-width: 1280px)";

/**
 * Calls `onChange` when the URL path changes (back/forward, links, redirects).
 * Renders nothing. Kept in its own Suspense boundary because, with Cache Components,
 * `usePathname` must not block the static shell of the header.
 */
function RouteChangeListener({ onChange }: { onChange: () => void }) {
  const pathname = usePathname();
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    onChange();
  }, [pathname, onChange]);
  return null;
}

/** Hamburger menu for mobile and tablet (below 1280px). */
export function MobileNav() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const panelId = useId();

  const close = useCallback(() => setOpen(false), []);

  // While open: Escape and outside clicks close the menu, the page behind can't scroll,
  // and widening the window to desktop size closes it.
  useEffect(() => {
    if (!open) return;

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    function onPointerDown(e: PointerEvent) {
      const target = e.target as Node;
      if (panelRef.current?.contains(target) || buttonRef.current?.contains(target)) return;
      setOpen(false);
    }
    const desktop = window.matchMedia(DESKTOP_QUERY);
    function onDesktop(e: MediaQueryListEvent) {
      if (e.matches) setOpen(false);
    }

    // Lock background scrolling. Pad by the scrollbar width so the page doesn't shift sideways.
    // Both <html> and <body> are locked because mobile browsers differ in which one scrolls.
    const root = document.documentElement;
    const body = document.body;
    const scrollbar = window.innerWidth - root.clientWidth;
    const prev = {
      overflow: root.style.overflow,
      paddingRight: root.style.paddingRight,
      bodyOverflow: body.style.overflow,
    };
    root.style.overflow = "hidden";
    body.style.overflow = "hidden";
    if (scrollbar > 0) root.style.paddingRight = `${scrollbar}px`;

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    desktop.addEventListener("change", onDesktop);

    // Move focus into the menu so keyboard users land on the first link.
    panelRef.current?.querySelector<HTMLElement>("a")?.focus();

    return () => {
      root.style.overflow = prev.overflow;
      root.style.paddingRight = prev.paddingRight;
      body.style.overflow = prev.bodyOverflow;
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [open]);

  return (
    <div className="xl:hidden">
      <Suspense fallback={null}>
        <RouteChangeListener onChange={close} />
      </Suspense>

      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((o) => !o)}
        className="relative flex size-10 items-center justify-center rounded-md border border-nav-border text-nav-foreground transition-all duration-200 hover:bg-nav-hover hover:text-nav-strong"
      >
        <Menu
          className={cn(
            "absolute size-5 transition-all duration-200 motion-reduce:transition-none",
            open ? "rotate-90 scale-75 opacity-0" : "rotate-0 scale-100 opacity-100",
          )}
          aria-hidden="true"
        />
        <X
          className={cn(
            "absolute size-5 transition-all duration-200 motion-reduce:transition-none",
            open ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-75 opacity-0",
          )}
          aria-hidden="true"
        />
      </button>

      {/* Dimmed backdrop below the header; tapping it closes the menu. */}
      <div
        aria-hidden="true"
        onClick={close}
        data-testid="mobile-nav-backdrop"
        className={cn(
          "fixed inset-x-0 bottom-0 top-16 bg-slate-950/40 transition-opacity duration-300 motion-reduce:transition-none",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      />

      {/* Full-width panel that slides down from under the header. */}
      <div
        ref={panelRef}
        id={panelId}
        inert={!open}
        className={cn(
          "fixed inset-x-0 top-16 max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-b border-nav-border bg-nav shadow-lg",
          "origin-top transition-all duration-300 ease-out motion-reduce:transition-none",
          open
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-4 opacity-0",
        )}
      >
        <nav aria-label="Mobile" className="mx-auto max-w-7xl px-6 py-4">
          <ul className="m-0 grid list-none gap-1 p-0">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <NavLink
                  href={item.href}
                  label={item.label}
                  onClick={close}
                  className={mobileLinkClass}
                  activeClassName={mobileLinkActiveClass}
                />
              </li>
            ))}
          </ul>
          <Link
            href="/contact"
            onClick={close}
            className="mt-3 block rounded-md bg-accent px-4 py-3 text-center text-[15px] font-semibold text-accent-foreground hover:bg-accent/90"
          >
            Get a Quote
          </Link>
        </nav>
      </div>
    </div>
  );
}
