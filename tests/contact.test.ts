import { beforeEach, describe, expect, it, vi } from "vitest";

const sendMock = vi.fn();
vi.mock("resend", () => ({
  Resend: class {
    emails = { send: sendMock };
  },
}));

import { buildEmail, parseContactForm, rateLimit, sendContactEmail } from "@/lib/contact";

function form(values: Record<string, string>) {
  const fd = new FormData();
  for (const [k, v] of Object.entries(values)) fd.set(k, v);
  return fd;
}

const valid = {
  name: "Ravi Kumar",
  phone: "+91 98765 43210",
  email: "ravi@example.com",
  service: "water-level-automation",
  message: "Need an automatic controller for a 1000 L overhead tank and sump.",
};

describe("contact validation", () => {
  it("accepts a valid enquiry", () => {
    expect(parseContactForm(form(valid)).result.success).toBe(true);
  });

  it("accepts an empty phone and empty service", () => {
    expect(parseContactForm(form({ ...valid, phone: "", service: "" })).result.success).toBe(true);
  });

  it("rejects bad email, short name, short message, bad phone and unknown service", () => {
    const { result } = parseContactForm(
      form({ name: "A", phone: "abc", email: "nope", service: "hacking", message: "hi" }),
    );
    expect(result.success).toBe(false);
    const paths = result.error!.issues.map((i) => i.path[0]);
    expect(paths).toEqual(expect.arrayContaining(["name", "phone", "email", "service", "message"]));
  });
});

describe("email content", () => {
  it("escapes HTML in user input", () => {
    const { html, text } = buildEmail({ ...valid, message: "<script>alert(1)</script> tank" });
    expect(html).not.toContain("<script>");
    expect(html).toContain("&lt;script&gt;");
    expect(text).toContain("Water Level Automation");
  });
});

describe("sendContactEmail", () => {
  beforeEach(() => sendMock.mockReset());

  it("sends through Resend with reply-to set to the customer", async () => {
    sendMock.mockResolvedValue({ data: { id: "1" }, error: null });
    const res = await sendContactEmail(valid, { apiKey: "re_test", to: "owner@example.com" });
    expect(res).toEqual({ ok: true, delivered: true });
    expect(sendMock).toHaveBeenCalledWith(
      expect.objectContaining({ to: ["owner@example.com"], replyTo: "ravi@example.com" }),
    );
  });

  it("reports failure when Resend returns an error", async () => {
    sendMock.mockResolvedValue({ data: null, error: { name: "validation_error", message: "x" } });
    const res = await sendContactEmail(valid, { apiKey: "re_test", to: "owner@example.com" });
    expect(res.ok).toBe(false);
  });

  it("logs instead of sending when not configured (development)", async () => {
    const info = vi.spyOn(console, "info").mockImplementation(() => {});
    const res = await sendContactEmail(valid, {});
    expect(res).toEqual({ ok: true, delivered: false });
    expect(sendMock).not.toHaveBeenCalled();
    info.mockRestore();
  });
});

describe("rateLimit", () => {
  it("blocks after the limit within the window and resets afterwards", () => {
    const key = "test-ip";
    const now = 1_000_000;
    for (let i = 0; i < 3; i++) expect(rateLimit(key, 3, 1000, now)).toBe(true);
    expect(rateLimit(key, 3, 1000, now)).toBe(false);
    expect(rateLimit(key, 3, 1000, now + 2000)).toBe(true);
  });
});
