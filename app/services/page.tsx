import type { Metadata } from "next";

import { Section, SectionHeading } from "@/components/section";
import { ServiceCard } from "@/components/service-card";
import { ContactCta, ProcessSteps } from "@/components/sections";
import { hero } from "@/lib/content";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Water level automation, electrical, electronics, industrial automation, solar support, installation and maintenance, and home automation services.",
};

export default function ServicesPage() {
  return (
    <>
      <Section className="bg-muted/60">
        <SectionHeading as="h1" eyebrow="Kriyatrix Services" title="Our Services" body={hero.body} />
      </Section>
      <Section>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </Section>
      <ProcessSteps />
      <ContactCta />
    </>
  );
}
