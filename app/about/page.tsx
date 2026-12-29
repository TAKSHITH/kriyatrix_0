import type { Metadata } from "next";

import { Section, SectionHeading } from "@/components/section";
import { ServiceIcon } from "@/components/service-icon";
import {
  ContactCta,
  ProcessSteps,
  ProjectsComingSoon,
  WhyChooseUs,
} from "@/components/sections";
import { about, hero } from "@/lib/content";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "About",
  description: about.body,
};

export default function AboutPage() {
  return (
    <>
      <Section className="bg-muted/60">
        <SectionHeading as="h1" eyebrow={about.eyebrow} title={about.title} body={about.body} />
        <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">{hero.body}</p>
      </Section>

      <Section>
        <h2 className="text-2xl font-bold tracking-tight">Areas of work</h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <li key={s.slug} className="flex items-center gap-3 rounded-xl border bg-card p-4">
              <ServiceIcon name={s.icon} className="size-5 text-primary" />
              <span className="font-medium">{s.title}</span>
            </li>
          ))}
        </ul>
      </Section>

      <WhyChooseUs />
      <ProcessSteps />
      <ProjectsComingSoon />
      <ContactCta />
    </>
  );
}
