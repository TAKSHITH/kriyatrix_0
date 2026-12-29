import { describe, expect, it, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";

const pathname = vi.hoisted(() => ({ current: "/" }));
vi.mock("next/navigation", () => ({ usePathname: () => pathname.current }));

import { isActivePath } from "@/components/nav-link";
import { MobileNav } from "@/components/mobile-nav";
import { SiteHeader } from "@/components/site-header";

describe("navigation", () => {
  it("shows a Contact Us link in the desktop header", () => {
    render(<SiteHeader />);
    const nav = screen.getByRole("navigation", { name: "Main" });
    expect(within(nav).getByRole("link", { name: "Contact Us" })).toHaveAttribute(
      "href",
      "/contact",
    );
  });

  it("shows a Contact Us link in the mobile menu", () => {
    render(<MobileNav />);
    const nav = screen.getByRole("navigation", { name: "Mobile", hidden: true });
    expect(
      within(nav).getByRole("link", { name: "Contact Us", hidden: true }),
    ).toHaveAttribute("href", "/contact");
  });

  it("marks the current page with aria-current", () => {
    pathname.current = "/contact";
    render(<SiteHeader />);
    const nav = screen.getByRole("navigation", { name: "Main" });
    expect(within(nav).getByRole("link", { name: "Contact Us" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(within(nav).getByRole("link", { name: "Home" })).not.toHaveAttribute("aria-current");
    pathname.current = "/";
  });

  it("styles the active link with the cyan underline and active background", () => {
    pathname.current = "/about";
    render(<SiteHeader />);
    const nav = screen.getByRole("navigation", { name: "Main" });
    const active = within(nav).getByRole("link", { name: "About" });
    expect(active).toHaveClass("bg-nav-active", "border-nav-accent", "font-semibold", "text-nav-strong");
    expect(active).not.toHaveClass("border-transparent", "font-medium");
    const inactive = within(nav).getByRole("link", { name: "Home" });
    expect(inactive).toHaveClass("border-transparent", "text-nav-foreground");
    expect(inactive).not.toHaveClass("bg-nav-active");
    pathname.current = "/";
  });

  it("matches nested paths but treats Home as exact", () => {
    expect(isActivePath("/", "/")).toBe(true);
    expect(isActivePath("/services", "/")).toBe(false);
    expect(isActivePath("/services/home-automation", "/services")).toBe(true);
    expect(isActivePath("/services-old", "/services")).toBe(false);
  });
});
