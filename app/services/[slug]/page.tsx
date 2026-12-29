import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ServiceDetail } from "@/components/service-detail";
import { WaterLevelDemoCard } from "@/components/water-level/demo-card";
import { getService, services } from "@/lib/services";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return { title: "Service not found" };
  return {
    title: service.title,
    description: service.summary,
    openGraph: { images: [{ url: service.image.src, alt: service.image.alt }] },
    // Services with a dedicated page share its content; point search engines to that page.
    alternates: { canonical: service.featurePage ?? `/services/${service.slug}` },
  };
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  return (
    <ServiceDetail service={service}>
      {service.slug === "water-level-automation" && <WaterLevelDemoCard />}
    </ServiceDetail>
  );
}
