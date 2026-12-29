import { describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";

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

describe("mobile and tablet menu", () => {
  const menuButton = () => screen.getByRole("button", { name: /menu/i });
  const panel = () => document.getElementById(menuButton().getAttribute("aria-controls")!)!;

  function openMenu() {
    render(<MobileNav />);
    fireEvent.click(menuButton());
    expect(menuButton()).toHaveAttribute("aria-expanded", "true");
  }

  it("starts closed, opens on the hamburger and closes again on the X", () => {
    render(<MobileNav />);
    expect(menuButton()).toHaveAttribute("aria-expanded", "false");
    expect(menuButton()).toHaveAccessibleName("Open menu");
    expect(panel()).toHaveAttribute("inert");

    fireEvent.click(menuButton());
    expect(menuButton()).toHaveAccessibleName("Close menu");
    expect(panel()).not.toHaveAttribute("inert");
    expect(panel()).toHaveClass("translate-y-0", "opacity-100");

    fireEvent.click(menuButton());
    expect(menuButton()).toHaveAttribute("aria-expanded", "false");
    expect(panel()).toHaveClass("-translate-y-4", "opacity-0");
  });

  it("closes on Escape and returns focus to the button", () => {
    openMenu();
    fireEvent.keyDown(document, { key: "Escape" });
    expect(menuButton()).toHaveAttribute("aria-expanded", "false");
    expect(menuButton()).toHaveFocus();
  });

  it("closes on a click outside the menu but not inside it", () => {
    openMenu();
    fireEvent.pointerDown(within(panel()).getByRole("navigation"));
    expect(menuButton()).toHaveAttribute("aria-expanded", "true");
    fireEvent.pointerDown(document.body);
    expect(menuButton()).toHaveAttribute("aria-expanded", "false");
  });

  it("closes when the backdrop is clicked", () => {
    openMenu();
    fireEvent.click(screen.getByTestId("mobile-nav-backdrop"));
    expect(menuButton()).toHaveAttribute("aria-expanded", "false");
  });

  it("closes after a link is chosen and after the route changes", () => {
    openMenu();
    fireEvent.click(within(panel()).getByRole("link", { name: "Services" }));
    expect(menuButton()).toHaveAttribute("aria-expanded", "false");

    cleanup();
    pathname.current = "/";
    const { rerender } = render(<MobileNav />);
    fireEvent.click(menuButton());
    pathname.current = "/about"; // e.g. browser back/forward
    rerender(<MobileNav />);
    expect(menuButton()).toHaveAttribute("aria-expanded", "false");
    pathname.current = "/";
  });

  it("locks page scrolling while open and restores it on close", () => {
    openMenu();
    expect(document.documentElement.style.overflow).toBe("hidden");
    expect(document.body.style.overflow).toBe("hidden");
    fireEvent.keyDown(document, { key: "Escape" });
    expect(document.documentElement.style.overflow).toBe("");
    expect(document.body.style.overflow).toBe("");
  });
});
