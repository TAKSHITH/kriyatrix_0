import {
  Cpu,
  Droplets,
  Factory,
  House,
  Sun,
  Wrench,
  Zap,
  type LucideProps,
} from "lucide-react";

import type { ServiceIcon as ServiceIconName } from "@/lib/services";

const icons = {
  water: Droplets,
  electrical: Zap,
  electronics: Cpu,
  industrial: Factory,
  solar: Sun,
  maintenance: Wrench,
  home: House,
} satisfies Record<ServiceIconName, unknown>;

export function ServiceIcon({
  name,
  ...props
}: { name: ServiceIconName } & LucideProps) {
  const Icon = icons[name];
  return <Icon aria-hidden="true" {...props} />;
}
