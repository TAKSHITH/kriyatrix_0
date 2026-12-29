import type { Metadata } from "next";

import { ServiceDetail } from "@/components/service-detail";
import { WaterLevelDemoCard } from "@/components/water-level/demo-card";
import { getService } from "@/lib/services";

export const metadata: Metadata = {
  title: "Water Level Indicator & Controller",
  description:
    "Water level indicators and automatic pump controllers for overhead tanks, sumps and borewells, with dry-run protection and monitoring.",
};

/** Same content as /services/water-level-automation; features and FAQs come from lib/services.ts. */
export default function WaterLevelIndicatorPage() {
  const service = getService("water-level-automation")!;

  return (
    <ServiceDetail service={service}>
      <WaterLevelDemoCard />
    </ServiceDetail>
  );
}
