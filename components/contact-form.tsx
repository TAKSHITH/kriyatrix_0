"use client";

import { useActionState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";

import { submitContact } from "@/app/contact/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NativeSelect } from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";
import type { ContactState } from "@/lib/contact";

const initialState: ContactState = { status: "idle", message: "" };

export function ContactForm({
  services,
  defaultService = "",
}: {
  services: { slug: string; title: string }[];
  defaultService?: string;
}) {
  const [state, formAction, pending] = useActionState(submitContact, initialState);

  if (state.status === "success") {
    return (
      <div role="status" className="flex flex-col items-center gap-3 py-10 text-center">
        <CheckCircle2 className="size-12 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
        <p className="text-lg font-medium">{state.message}</p>
      </div>
    );
  }

  const v = state.values ?? {};
  const err = state.errors ?? {};
  const fieldError = (name: keyof typeof err) =>
    err[name]?.[0] ? (
      <p id={`${name}-error`} className="text-sm text-red-600 dark:text-red-400">
        {err[name]![0]}
      </p>
    ) : null;

  return (
    <form action={formAction} className="grid gap-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="name">Name *</Label>
          <Input
            id="name"
            name="name"
            autoComplete="name"
            required
            defaultValue={v.name}
            aria-invalid={Boolean(err.name)}
            aria-describedby={err.name ? "name-error" : undefined}
          />
          {fieldError("name")}
        </div>
        <div className="grid gap-2">
          <Label htmlFor="phone">Phone</Label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            defaultValue={v.phone}
            aria-invalid={Boolean(err.phone)}
            aria-describedby={err.phone ? "phone-error" : undefined}
          />
          {fieldError("phone")}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="email">Email *</Label>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            defaultValue={v.email}
            aria-invalid={Boolean(err.email)}
            aria-describedby={err.email ? "email-error" : undefined}
          />
          {fieldError("email")}
        </div>
        <div className="grid gap-2">
          <Label htmlFor="service">Service</Label>
          <NativeSelect
            id="service"
            name="service"
            defaultValue={v.service ?? defaultService}
            aria-invalid={Boolean(err.service)}
          >
            <option value="">Select a service</option>
            {services.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.title}
              </option>
            ))}
            <option value="other">Other</option>
          </NativeSelect>
          {fieldError("service")}
        </div>
      </div>

      <div className="grid gap-2">
        <Label htmlFor="message">Your requirement *</Label>
        <Textarea
          id="message"
          name="message"
          rows={6}
          required
          placeholder="Describe your application, site and what you need."
          defaultValue={v.message}
          aria-invalid={Boolean(err.message)}
          aria-describedby={err.message ? "message-error" : undefined}
        />
        {fieldError("message")}
      </div>

      {/* Honeypot field, hidden from users and assistive tech. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="company_website">Leave this field empty</label>
        <input id="company_website" name="company_website" tabIndex={-1} autoComplete="off" />
      </div>

      {state.status === "error" && (
        <p
          role="alert"
          className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700 dark:bg-red-950/60 dark:text-red-300"
        >
          {state.message}
        </p>
      )}

      <Button type="submit" size="lg" variant="accent" disabled={pending} className="w-full sm:w-fit">
        {pending && <Loader2 className="animate-spin" aria-hidden="true" />}
        {pending ? "Sending…" : "Send Requirement"}
      </Button>
    </form>
  );
}
