import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, ChevronDown } from "lucide-react";

import { FeatureIcon } from "@/components/feature-icon";
import { Section, SectionHeading } from "@/components/section";
import { ServiceIcon } from "@/components/service-icon";
import { ContactCta, ProcessSteps } from "@/components/sections";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { services, type Service } from "@/lib/services";

export function ServiceDetail({
  service,
  children,
}: {
  service: Service;
  /** Extra sections for dedicated feature pages, shown after the feature grid. */
  children?: React.ReactNode;
}) {
  const related = services.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <>
      <Section className="bg-muted/60">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <Badge variant="secondary" className="gap-1.5">
              <ServiceIcon name={service.icon} />
              Service {service.number}
            </Badge>
            <h1 className="mt-4 text-3xl font-bold tracking-tight md:text-5xl">
              {service.title}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              {service.summary}
            </p>
            <p className="mt-3 leading-relaxed text-muted-foreground">{service.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="accent" size="lg">
                <Link href={`/contact?service=${service.slug}`}>Request a Quote</Link>
              </Button>
              {service.featurePage && (
                <Button asChild variant="outline" size="lg">
                  <Link href={service.featurePage}>
                    Learn more <ArrowRight aria-hidden="true" />
                  </Link>
                </Button>
              )}
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-muted shadow-sm">
            <Image
              src={service.image.src}
              alt={service.image.alt}
              fill
              priority
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </Section>

      <Section>
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-xl">
                <h2>What this includes</h2>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {service.offerings.map((o) => (
                  <li key={o} className="flex gap-3">
                    <Check className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                    <span>{o}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-xl">
                <h2>Typical applications</h2>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="flex flex-wrap gap-2">
                {service.applications.map((a) => (
                  <li key={a}>
                    <Badge variant="outline" className="px-3 py-1 text-sm">
                      {a}
                    </Badge>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
                Scope, pricing assumptions and timelines are confirmed with you before work
                starts. Site visits, if needed, may be chargeable and will be confirmed in
                advance.
              </p>
            </CardContent>
          </Card>
        </div>
      </Section>

      <Section className="pt-0 md:pt-0">
        <SectionHeading
          eyebrow={service.title}
          title={service.featuresHeading.title}
          body={service.featuresHeading.body}
        />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" data-testid="feature-grid">
          {service.features.map((f) => (
            <li key={f.title}>
              <Card className="h-full gap-3">
                <CardHeader>
                  <span className="flex size-10 items-center justify-center rounded-lg bg-secondary text-secondary-foreground">
                    <FeatureIcon name={f.icon} className="size-5" />
                  </span>
                  <CardTitle className="text-base">
                    <h3>{f.title}</h3>
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm leading-relaxed text-muted-foreground">
                  {f.body}
                </CardContent>
              </Card>
            </li>
          ))}
        </ul>
      </Section>

      {children}

      <ProcessSteps />

      <Section className="pt-0 md:pt-0">
        <h2 className="text-2xl font-bold tracking-tight">Frequently asked questions</h2>
        <div className="mt-6 divide-y rounded-xl border bg-card">
          {service.faqs.map((faq) => (
            <details key={faq.q} className="group px-5 py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium [&::-webkit-details-marker]:hidden">
                {faq.q}
                <ChevronDown
                  className="size-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="mt-3 leading-relaxed text-muted-foreground">{faq.a}</p>
            </details>
          ))}
        </div>
      </Section>

      <Section className="bg-muted/60">
        <h2 className="text-2xl font-bold tracking-tight">Other services</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-3">
          {related.map((s) => (
            <li key={s.slug}>
              <Link
                href={`/services/${s.slug}`}
                className="flex h-full items-center gap-3 rounded-xl border bg-card p-4 hover:shadow-md"
              >
                <ServiceIcon name={s.icon} className="size-5 text-primary" />
                <span className="font-medium">{s.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <ContactCta />
    </>
  );
}
