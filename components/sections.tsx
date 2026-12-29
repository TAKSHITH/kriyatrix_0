import Link from "next/link";
import { CheckCircle2, ImageOff } from "lucide-react";

import { Section, SectionHeading } from "@/components/section";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cta, processSteps, projectsNotice, whyChooseUs } from "@/lib/content";

export function WhyChooseUs() {
  return (
    <Section className="bg-muted/60">
      <SectionHeading eyebrow="Why Kriyatrix" title="How we work with you" />
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {whyChooseUs.map((item) => (
          <Card key={item.title} className="gap-3">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <CheckCircle2 className="size-5 text-primary" aria-hidden="true" />
                <h3>{item.title}</h3>
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm leading-relaxed text-muted-foreground">
              {item.body}
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  );
}

export function ProcessSteps() {
  return (
    <Section>
      <SectionHeading eyebrow="Our Process" title="From requirement to handover" />
      <ol className="mt-10 grid gap-4 md:grid-cols-5">
        {processSteps.map((step, i) => (
          <li key={step.title}>
            <Card className="h-full gap-3 border-t-4 border-t-accent">
              <CardHeader>
                <span className="font-mono text-sm font-semibold text-primary">
                  Step {i + 1}
                </span>
                <CardTitle className="text-base">
                  <h3>{step.title}</h3>
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm leading-relaxed text-muted-foreground">
                {step.body}
              </CardContent>
            </Card>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function ProjectsComingSoon() {
  return (
    <Section id="projects" className="bg-muted/60">
      <Card className="mx-auto max-w-3xl items-center text-center" data-testid="projects-notice">
        <CardHeader className="justify-items-center">
          <ImageOff className="size-10 text-muted-foreground" aria-hidden="true" />
          <CardTitle className="text-2xl">
            <h2>{projectsNotice.title}</h2>
          </CardTitle>
        </CardHeader>
        <CardContent className="leading-relaxed text-muted-foreground">
          {projectsNotice.body}
        </CardContent>
      </Card>
    </Section>
  );
}

export function ContactCta() {
  return (
    <section className="bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 py-16 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-amber-300">
            {cta.eyebrow}
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight">{cta.title}</h2>
          <p className="mt-3 text-blue-100">{cta.body}</p>
        </div>
        <Button asChild size="lg" variant="accent">
          <Link href="/contact">Share Your Requirement</Link>
        </Button>
      </div>
    </section>
  );
}
