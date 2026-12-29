import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { ServiceIcon } from "@/components/service-icon";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Service } from "@/lib/services";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <Card className="group gap-0 overflow-hidden pt-0 transition-shadow hover:shadow-md">
      <div className="relative aspect-[16/9] overflow-hidden bg-muted">
        <Image
          src={service.image.src}
          alt={service.image.alt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-md bg-slate-950/80 px-2 py-1 font-mono text-xs font-semibold text-amber-400">
          {service.number}
        </span>
      </div>
      <CardHeader className="pt-5">
        <div className="flex items-center gap-2">
          <span className="flex size-8 items-center justify-center rounded-md bg-secondary text-secondary-foreground">
            <ServiceIcon name={service.icon} className="size-4" />
          </span>
          <CardTitle className="text-lg">
            <h3>{service.title}</h3>
          </CardTitle>
        </div>
        <CardDescription className="mt-2 leading-relaxed">{service.summary}</CardDescription>
      </CardHeader>
      <CardContent className="flex-1" />
      <CardFooter className="pt-5">
        <Link
          href={`/services/${service.slug}`}
          className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline underline-offset-4"
          aria-label={`Explore category: ${service.title}`}
        >
          Explore category
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </CardFooter>
    </Card>
  );
}
