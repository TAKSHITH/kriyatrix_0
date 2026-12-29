import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";

import { Section, SectionHeading } from "@/components/section";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { LiveDashboard } from "@/components/water-level/live-dashboard";
import { getCurrentSnapshot } from "@/lib/simulator";

export const metadata: Metadata = {
  title: "Water Level Monitoring Demo",
  description:
    "Live demo of a water level monitoring dashboard with tank level, pump status and 24-hour history, using simulated data.",
};

/** Rendered on the server for every request (SSR), then kept live by client polling. */
async function DashboardData() {
  await connection();
  const snapshot = getCurrentSnapshot();
  return <LiveDashboard initial={snapshot} />;
}

function DashboardSkeleton() {
  return (
    <div className="grid gap-6 lg:grid-cols-3" aria-busy="true" aria-label="Loading dashboard">
      {[0, 1, 2].map((i) => (
        <Card key={i} className="h-72 animate-pulse bg-muted" />
      ))}
    </div>
  );
}

export default function WaterLevelPage() {
  return (
    <>
      <Section className="bg-muted/60 pb-10 md:pb-12">
        <SectionHeading
          as="h1"
          eyebrow="Live Demo"
          title="Water Level Monitoring Dashboard"
          body="This dashboard shows how a water level automation system can report tank level, pump status and history. All readings on this page are simulated demo data, not a real installation."
        />
      </Section>
      <Section className="pt-10 md:pt-12">
        <Suspense fallback={<DashboardSkeleton />}>
          <DashboardData />
        </Suspense>
        <Card className="mt-10">
          <CardContent className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <p className="text-muted-foreground">
              Want automatic tank filling, dry-run protection or remote monitoring for your
              site?
            </p>
            <div className="flex gap-3">
              <Button asChild variant="outline">
                <Link href="/water-level-indicator">Water level solutions</Link>
              </Button>
              <Button asChild variant="accent">
                <Link href="/contact?service=water-level-automation">Request a Quote</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </Section>
    </>
  );
}
