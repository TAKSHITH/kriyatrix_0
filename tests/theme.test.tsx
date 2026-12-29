import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";

import { ThemeToggle } from "@/components/theme-toggle";
import { THEME_STORAGE_KEY, themeInitScript } from "@/lib/theme";

function mockSystemDark(dark: boolean) {
  window.matchMedia = vi.fn().mockReturnValue({
    matches: dark,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }) as unknown as typeof window.matchMedia;
}

const root = () => document.documentElement;

describe("dark mode", () => {
  beforeEach(() => {
    localStorage.clear();
    root().classList.remove("dark");
  });
  afterEach(() => vi.restoreAllMocks());

  it("init script follows the OS preference when nothing is saved", () => {
    mockSystemDark(true);
    new Function(themeInitScript)();
    expect(root()).toHaveClass("dark");
  });

  it("init script prefers the saved choice over the OS preference", () => {
    mockSystemDark(true);
    localStorage.setItem(THEME_STORAGE_KEY, "light");
    new Function(themeInitScript)();
    expect(root()).not.toHaveClass("dark");
  });

  it("toggle switches the class and saves the choice", () => {
    mockSystemDark(false);
    render(<ThemeToggle />);
    const button = screen.getByRole("button", { name: "Toggle dark mode" });

    fireEvent.click(button);
    expect(root()).toHaveClass("dark");
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe("dark");

    fireEvent.click(button);
    expect(root()).not.toHaveClass("dark");
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe("light");
  });
});
