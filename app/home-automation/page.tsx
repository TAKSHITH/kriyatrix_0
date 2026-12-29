import type { Metadata } from "next";

import { ServiceDetail } from "@/components/service-detail";
import { getService } from "@/lib/services";

export const metadata: Metadata = {
  title: "Home Automation",
  description:
    "Home automation for lighting, switches, fans and appliances, with scheduling and integration with water level and pump automation.",
};

/** Same content as /services/home-automation; features and FAQs come from lib/services.ts. */
export default function HomeAutomationPage() {
  const service = getService("home-automation")!;
  return <ServiceDetail service={service} />;
}
