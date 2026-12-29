/**
 * Central business details. Contact fields are intentionally empty until the
 * business provides verified details; components hide empty values.
 */
export const siteConfig = {
  name: "Kriyatrix Services",
  shortName: "Kriyatrix",
  tagline: "Electrical, Electronics & Automation Services",
  description:
    "Kriyatrix Services provides electrical, electronics and automation services for residential, commercial and industrial applications, including water level automation, home automation, electrical installations, customized electronic systems and industrial automation.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  /** Used to format dashboard times identically on server and client. */
  timeZone: "Asia/Kolkata",
  contact: {
    phone: "", // e.g. "+91 90000 00000"
    email: "", // e.g. "info@example.com"
    address: "", // e.g. "City, State"
    hours: "", // e.g. "Mon–Sat, 9:00 AM – 6:00 PM"
  } as { phone: string; email: string; address: string; hours: string },
  nav: [
    { href: "/", label: "Home" },
    { href: "/services", label: "Services" },
    { href: "/water-level-indicator", label: "Water Level" },
    { href: "/home-automation", label: "Home Automation" },
    { href: "/water-level", label: "Live Demo" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact Us" },
  ],
} as const;

export type NavItem = (typeof siteConfig.nav)[number];
