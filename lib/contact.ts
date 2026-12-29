import { z } from "zod";
import { Resend } from "resend";

import { services } from "@/lib/services";
import { siteConfig } from "@/lib/site-config";

const serviceSlugs = services.map((s) => s.slug);

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100),
  phone: z
    .string()
    .trim()
    .max(20)
    .regex(/^[+\d][\d\s-]{6,19}$/, "Please enter a valid phone number.")
    .or(z.literal("")),
  email: z.email("Please enter a valid email address.").max(200),
  service: z
    .string()
    .refine((v) => v === "" || v === "other" || serviceSlugs.includes(v), "Please choose a service."),
  message: z
    .string()
    .trim()
    .min(10, "Please describe your requirement (at least 10 characters).")
    .max(4000),
});

export type ContactInput = z.infer<typeof contactSchema>;

export type ContactState = {
  status: "idle" | "success" | "error";
  message: string;
  errors?: Partial<Record<keyof ContactInput, string[]>>;
  values?: Partial<Record<keyof ContactInput, string>>;
};

export function parseContactForm(formData: FormData) {
  const raw = {
    name: String(formData.get("name") ?? ""),
    phone: String(formData.get("phone") ?? ""),
    email: String(formData.get("email") ?? ""),
    service: String(formData.get("service") ?? ""),
    message: String(formData.get("message") ?? ""),
  };
  return { raw, result: contactSchema.safeParse(raw) };
}

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export function serviceLabel(slug: string) {
  if (!slug) return "Not specified";
  if (slug === "other") return "Other";
  return services.find((s) => s.slug === slug)?.title ?? slug;
}

export function buildEmail(data: ContactInput) {
  const rows: [string, string][] = [
    ["Name", data.name],
    ["Phone", data.phone || "-"],
    ["Email", data.email],
    ["Service", serviceLabel(data.service)],
  ];
  const text =
    rows.map(([k, v]) => `${k}: ${v}`).join("\n") + `\n\nRequirement:\n${data.message}`;
  const html =
    `<h2>New enquiry from ${escapeHtml(siteConfig.name)} website</h2><table>` +
    rows
      .map(([k, v]) => `<tr><td><strong>${k}</strong></td><td>${escapeHtml(v)}</td></tr>`)
      .join("") +
    `</table><p><strong>Requirement:</strong></p><p style="white-space:pre-wrap">${escapeHtml(data.message)}</p>`;
  return {
    subject: `Website enquiry: ${serviceLabel(data.service)} – ${data.name}`.slice(0, 150),
    text,
    html,
  };
}

/**
 * Sends the enquiry with Resend. Without RESEND_API_KEY / CONTACT_TO_EMAIL it logs
 * the enquiry instead (useful in development).
 */
export async function sendContactEmail(
  data: ContactInput,
  env: { apiKey?: string; to?: string; from?: string } = {
    apiKey: process.env.RESEND_API_KEY,
    to: process.env.CONTACT_TO_EMAIL,
    from: process.env.CONTACT_FROM_EMAIL,
  },
): Promise<{ ok: boolean; delivered: boolean }> {
  const email = buildEmail(data);

  if (!env.apiKey || !env.to) {
    if (process.env.NODE_ENV === "production") {
      console.error("Contact form: RESEND_API_KEY or CONTACT_TO_EMAIL is not set.");
      return { ok: false, delivered: false };
    }
    console.info("[contact] Email not configured. Enquiry received:\n" + email.text);
    return { ok: true, delivered: false };
  }

  const resend = new Resend(env.apiKey);
  const { error } = await resend.emails.send({
    from: env.from || `${siteConfig.name} <onboarding@resend.dev>`,
    to: env.to.split(",").map((s) => s.trim()),
    replyTo: data.email,
    subject: email.subject,
    text: email.text,
    html: email.html,
  });

  if (error) {
    console.error("Contact form: Resend error", error.name);
    return { ok: false, delivered: false };
  }
  return { ok: true, delivered: true };
}

/** Simple fixed-window rate limit. In-memory, so it is per server instance only. */
const hits = new Map<string, { count: number; reset: number }>();
export function rateLimit(key: string, limit = 5, windowMs = 10 * 60 * 1000, now = Date.now()) {
  const entry = hits.get(key);
  if (!entry || entry.reset < now) {
    hits.set(key, { count: 1, reset: now + windowMs });
    return true;
  }
  if (entry.count >= limit) return false;
  entry.count += 1;
  return true;
}
