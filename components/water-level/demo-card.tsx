import Link from "next/link";

import { Section } from "@/components/section";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function WaterLevelDemoCard() {
  return (
    <Section className="pt-0 md:pt-0">
      <Card className="border-primary/20 bg-blue-50 dark:bg-blue-950/40 md:flex-row md:items-center md:justify-between">
        <CardHeader className="md:flex-1">
          <CardTitle className="text-xl">
            <h2>Try the monitoring dashboard</h2>
          </CardTitle>
          <CardDescription className="text-base">
            See how tank level, pump status and 24-hour history could look on a live
            dashboard. The demo uses simulated data.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button asChild>
            <Link href="/water-level">Open live demo</Link>
          </Button>
        </CardContent>
      </Card>
    </Section>
  );
}
