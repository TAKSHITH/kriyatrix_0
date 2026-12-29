import type { Metadata } from "next";
import { Suspense } from "react";
import { Mail, MapPin, Phone } from "lucide-react";

import { ContactForm } from "@/components/contact-form";
import { Section, SectionHeading } from "@/components/section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cta } from "@/lib/content";
import { services } from "@/lib/services";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact Us",
  description: cta.body,
};

const serviceOptions = services.map(({ slug, title }) => ({ slug, title }));

async function PreselectedForm({
  searchParams,
}: {
  searchParams: PageProps<"/contact">["searchParams"];
}) {
  const sp = await searchParams;
  const requested = typeof sp.service === "string" ? sp.service : "";
  const defaultService = serviceOptions.some((s) => s.slug === requested) ? requested : "";
  return <ContactForm services={serviceOptions} defaultService={defaultService} />;
}

export default function ContactPage(props: PageProps<"/contact">) {
  const { phone, email, address } = siteConfig.contact;

  return (
    <Section className="bg-muted/60">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <SectionHeading as="h1" eyebrow="Contact Us" title={cta.title} body={cta.body} />
          <ul className="mt-8 space-y-3 text-muted-foreground">
            {phone && (
              <li className="flex items-center gap-3">
                <Phone className="size-5 text-primary" aria-hidden="true" />
                <a href={`tel:${phone.replace(/\s/g, "")}`}>{phone}</a>
              </li>
            )}
            {email && (
              <li className="flex items-center gap-3">
                <Mail className="size-5 text-primary" aria-hidden="true" />
                <a href={`mailto:${email}`}>{email}</a>
              </li>
            )}
            {address && (
              <li className="flex items-center gap-3">
                <MapPin className="size-5 text-primary" aria-hidden="true" />
                {address}
              </li>
            )}
          </ul>
          <p className="mt-8 text-sm leading-relaxed text-muted-foreground">
            We aim to communicate scope, pricing assumptions and timelines clearly before
            starting work. Site visits, if needed, may be chargeable and will be confirmed
            in advance.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-xl">
              <h2>Share your requirement</h2>
            </CardTitle>
          </CardHeader>
          <CardContent className="relative">
            <Suspense fallback={<ContactForm services={serviceOptions} />}>
              <PreselectedForm searchParams={props.searchParams} />
            </Suspense>
          </CardContent>
        </Card>
      </div>
    </Section>
  );
}
