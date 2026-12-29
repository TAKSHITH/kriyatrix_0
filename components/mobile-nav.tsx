"use client";

import { useRef } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";

import { NavLink } from "@/components/nav-link";
import { siteConfig } from "@/lib/site-config";

/** Same look as the desktop navbar links, stacked. */
const mobileLinkClass =
  "block rounded-md border-b-2 border-transparent px-4 py-2.5 text-[15px] font-medium text-nav-foreground transition-all duration-200 hover:bg-nav-hover hover:text-nav-strong";
const mobileLinkActiveClass = "bg-nav-active font-semibold text-nav-strong border-nav-accent";

/** Disclosure-based mobile menu. Opens without JS; closes on link click when JS is loaded. */
export function MobileNav() {
  const ref = useRef<HTMLDetailsElement>(null);
  const close = () => {
    if (ref.current) ref.current.open = false;
  };

  return (
    <details ref={ref} className="group relative xl:hidden">
      <summary
        className="flex size-9 cursor-pointer list-none items-center justify-center rounded-md border border-nav-border text-nav-foreground transition-all duration-200 hover:bg-nav-hover hover:text-nav-strong [&::-webkit-details-marker]:hidden"
        aria-label="Menu"
      >
        <Menu className="size-5" aria-hidden="true" />
      </summary>
      <nav
        aria-label="Mobile"
        className="absolute right-0 mt-2 w-60 rounded-lg border border-nav-border bg-nav p-2 shadow-lg"
      >
        <ul className="m-0 flex list-none flex-col gap-1 p-0">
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
          <li>
            <Link
              href="/contact"
              onClick={close}
              className="mt-1 block rounded-md bg-accent px-4 py-2.5 text-[15px] font-semibold text-accent-foreground"
            >
              Get a Quote
            </Link>
          </li>
        </ul>
      </nav>
    </details>
  );
}
