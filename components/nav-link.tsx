"use client";

import { Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";

type NavLinkProps = {
  href: string;
  label: string;
  className?: string;
  activeClassName?: string;
  onClick?: () => void;
};

export function isActivePath(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function ActiveNavLink({ href, label, className, activeClassName, onClick }: NavLinkProps) {
  const pathname = usePathname();
  const active = isActivePath(pathname, href);
  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={cn(className, active && activeClassName)}
    >
      {label}
    </Link>
  );
}

/**
 * Nav link that highlights the current page. With Cache Components, `usePathname`
 * must sit inside Suspense; the fallback is the same link without the active style,
 * so the static shell always contains working links.
 */
export function NavLink(props: NavLinkProps) {
  const { href, label, className, onClick } = props;
  return (
    <Suspense
      fallback={
        <Link href={href} onClick={onClick} className={className}>
          {label}
        </Link>
      }
    >
      <ActiveNavLink {...props} />
    </Suspense>
  );
}
