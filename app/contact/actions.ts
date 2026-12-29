"use server";

import { z } from "zod";
import { headers } from "next/headers";

import { parseContactForm, rateLimit, sendContactEmail, type ContactState } from "@/lib/contact";

export async function submitContact(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  // Honeypot: real users never fill this hidden field.
  if (String(formData.get("company_website") ?? "") !== "") {
    return { status: "success", message: "Thank you. We will get back to you soon." };
  }

  const { raw, result } = parseContactForm(formData);
  if (!result.success) {
    return {
      status: "error",
      message: "Please correct the highlighted fields.",
      errors: z.flattenError(result.error).fieldErrors,
      values: raw,
    };
  }

  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
  if (!rateLimit(ip)) {
    return {
      status: "error",
      message: "Too many requests. Please try again in a few minutes.",
      values: raw,
    };
  }

  const sent = await sendContactEmail(result.data);
  if (!sent.ok) {
    return {
      status: "error",
      message: "Sorry, we couldn't send your message right now. Please try again later.",
      values: raw,
    };
  }

  return {
    status: "success",
    message: "Thank you. Your requirement has been sent. We will review it and get back to you.",
  };
}
