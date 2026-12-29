import Image from "next/image";
import Link from "next/link";
import { Activity, ArrowRight } from "lucide-react";

import { Section, SectionHeading } from "@/components/section";
import { ServiceCard } from "@/components/service-card";
import {
  ContactCta,
  ProcessSteps,
  ProjectsComingSoon,
  WhyChooseUs,
} from "@/components/sections";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { about, hero } from "@/lib/content";
import { services } from "@/lib/services";

const heroImage = {
  src: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1600&q=70",
  alt: "Illustrative photo of electrical installation work",
};

export default function HomePage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-slate-950 text-white">
        <Image
          src={heroImage.src}
          alt={heroImage.alt}
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover opacity-30"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-slate-950 via-slate-950/85 to-blue-950/60" />
        <div className="mx-auto max-w-6xl px-4 py-24 md:py-32">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-400">
            {hero.eyebrow}
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight md:text-6xl">
            {hero.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-200">{hero.body}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button asChild size="lg" variant="accent">
              <Link href="/contact">Share Your Requirement</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white"
            >
              <Link href="/services">Explore Services</Link>
            </Button>
          </div>
        </div>
      </section>

      <Section>
        <div className="grid items-center gap-10 md:grid-cols-2">
          <SectionHeading eyebrow={about.eyebrow} title={about.title} body={about.body} />
          <div className="flex md:justify-end">
            <Button asChild variant="outline" size="lg">
              <Link href="/about">
                More about Kriyatrix Services <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </Section>

      <Section className="pt-0 md:pt-0">
        <SectionHeading
          eyebrow="What We Do"
          title="Service Categories"
          body="Practical electrical, electronics and automation work for homes, businesses and industry."
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </Section>

      <Section className="pt-0 md:pt-0">
        <Card className="border-primary/20 bg-gradient-to-br from-blue-50 to-amber-50 dark:from-blue-950/50 dark:to-amber-950/30 md:flex-row md:items-center md:justify-between">
          <CardHeader className="md:flex-1">
            <CardTitle className="flex items-center gap-2 text-xl">
              <Activity className="size-5 text-primary" aria-hidden="true" />
              <h2>See a water level monitoring demo</h2>
            </CardTitle>
            <CardDescription className="text-base">
              A live dashboard with simulated tank readings shows the kind of monitoring a
              water level automation system can provide.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild>
              <Link href="/water-level">Open live demo</Link>
            </Button>
          </CardContent>
        </Card>
      </Section>

      <WhyChooseUs />
      <ProcessSteps />
      <ProjectsComingSoon />
      <ContactCta />
    </>
  );
}
