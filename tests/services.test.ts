import { describe, expect, it } from "vitest";

import { getService, services } from "@/lib/services";

describe("services data", () => {
  it("has the six original categories plus Home Automation", () => {
    expect(services.map((s) => s.title)).toEqual([
      "Water Level Automation",
      "Electrical Services",
      "Electronics Services",
      "Industrial Automation",
      "Solar & Renewable Energy Support",
      "Installation & Maintenance",
      "Home Automation",
    ]);
  });

  it("has unique slugs and numbers", () => {
    expect(new Set(services.map((s) => s.slug)).size).toBe(services.length);
    expect(new Set(services.map((s) => s.number)).size).toBe(services.length);
  });

  it("gives every service an allowed image with alt text marked as illustrative", () => {
    for (const s of services) {
      // Remote stock photos (allowed in next.config.ts) or local files in /public/images.
      expect(s.image.src).toMatch(/^(https:\/\/images\.(unsplash|pexels)\.com\/|\/images\/)/);
      expect(s.image.alt.length).toBeGreaterThan(10);
      expect(s.image.alt.toLowerCase()).toContain("illustrative");
    }
  });

  it("gives every service six features and at least three FAQs", () => {
    for (const s of services) {
      expect(s.features, s.slug).toHaveLength(6);
      expect(new Set(s.features.map((f) => f.title)).size, s.slug).toBe(6);
      expect(s.faqs.length, s.slug).toBeGreaterThanOrEqual(3);
      expect(s.featuresHeading.title.length, s.slug).toBeGreaterThan(0);
    }
  });

  it("finds services by slug and returns undefined for unknown slugs", () => {
    expect(getService("electrical-services")?.title).toBe("Electrical Services");
    expect(getService("does-not-exist")).toBeUndefined();
  });
});
