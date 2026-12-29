import Link from "next/link";
import { Zap } from "lucide-react";

import { Button } from "@/components/ui/button";
import { MobileNav } from "@/components/mobile-nav";
import { NavLink } from "@/components/nav-link";
import { ThemeToggle } from "@/components/theme-toggle";
import { siteConfig } from "@/lib/site-config";

/**
 * Navbar link styles. Colors come from the --nav-* variables in globals.css:
 * light bar in light mode, the dark slate bar with cyan underline in dark mode.
 */
export const navLinkClass =
  "inline-block whitespace-nowrap rounded-md border-b-2 border-transparent px-4 py-2.5 text-[15px] font-medium text-nav-foreground transition-all duration-200 hover:bg-nav-hover hover:text-nav-strong";
export const navLinkActiveClass = "bg-nav-active font-semibold text-nav-strong border-nav-accent";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-nav-border bg-nav text-nav-foreground">
      {/* Wider than the page content (max-w-7xl) so all 7 links fit on one line from xl. */}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-6">
        <Link href="/" className="flex items-center gap-2 font-semibold text-nav-strong">
          <span className="flex size-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Zap className="size-4" aria-hidden="true" />
          </span>
          <span>
            {siteConfig.shortName}
            <span className="text-accent"> Services</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="m-0 flex list-none items-center gap-2 p-0">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <NavLink
                  href={item.href}
                  label={item.label}
                  className={navLinkClass}
                  activeClassName={navLinkActiveClass}
                />
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild variant="accent" className="hidden sm:inline-flex">
            <Link href="/contact">Get a Quote</Link>
          </Button>
          <ThemeToggle />
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
