import Link from "next/link";

import { services } from "@/lib/services";
import { siteConfig } from "@/lib/site-config";

export function SiteFooter() {
  const { phone, email, address, hours } = siteConfig.contact;
  const hasContact = Boolean(phone || email || address || hours);

  return (
    <footer className="mt-auto border-t bg-slate-950 text-slate-300">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-3">
        <div>
          <p className="text-lg font-semibold text-white">{siteConfig.name}</p>
          <p className="mt-3 text-sm leading-relaxed">{siteConfig.tagline}</p>
        </div>

        <div>
          <p className="text-sm font-semibold text-white">Services</p>
          <ul className="mt-3 space-y-2 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="hover:text-amber-400">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold text-white">Contact</p>
          {hasContact ? (
            <ul className="mt-3 space-y-2 text-sm">
              {phone && (
                <li>
                  <a href={`tel:${phone.replace(/\s/g, "")}`} className="hover:text-amber-400">
                    {phone}
                  </a>
                </li>
              )}
              {email && (
                <li>
                  <a href={`mailto:${email}`} className="hover:text-amber-400">
                    {email}
                  </a>
                </li>
              )}
              {address && <li>{address}</li>}
              {hours && <li>{hours}</li>}
            </ul>
          ) : (
            <p className="mt-3 text-sm">
              Send your requirement through our{" "}
              <Link href="/contact" className="text-amber-400 underline-offset-4 hover:underline">
                contact form
              </Link>
              .
            </p>
          )}
        </div>
      </div>
      <div className="border-t border-slate-800">
        <p className="mx-auto max-w-6xl px-4 py-4 text-xs text-slate-400">
          © {siteConfig.name}. Photos on this site are illustrative stock images, not
          completed Kriyatrix projects.
        </p>
      </div>
    </footer>
  );
}
