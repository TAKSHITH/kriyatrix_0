"use client";

import { useState } from "react";
import { Braces, Check, Copy, ExternalLink } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { WaterLevelSnapshot } from "@/lib/simulator";
import { cn } from "@/lib/utils";

type View = "reading" | "full";

/** Shows the dashboard data as formatted JSON, in the same shape as GET /api/water-level. */
export function JsonPanel({
  snapshot,
  source,
}: {
  snapshot: WaterLevelSnapshot;
  source: "live" | "interactive";
}) {
  const [view, setView] = useState<View>("reading");
  const [copied, setCopied] = useState(false);

  const data =
    view === "reading"
      ? { demo: true, source, reading: snapshot.reading }
      : { demo: true, source, ...snapshot };
  const json = JSON.stringify(data, null, 2);

  async function copy() {
    try {
      await navigator.clipboard.writeText(json);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can be blocked (e.g. non-HTTPS); the JSON is still selectable in the panel.
    }
  }

  return (
    <Card>
      <CardHeader className="gap-3 md:grid-cols-[1fr_auto] md:items-center">
        <div className="grid gap-1.5">
          <CardTitle className="flex items-center gap-2">
            <Braces className="size-5 text-primary" aria-hidden="true" />
            <h2>Raw data (JSON)</h2>
          </CardTitle>
          <CardDescription>
            {source === "interactive"
              ? "Readings from your interactive demo. The API link still returns the shared live data."
              : "The same data the dashboard reads from /api/water-level, updated every 5 seconds."}
          </CardDescription>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div role="group" aria-label="JSON view" className="flex rounded-md border p-0.5">
            {(
              [
                ["reading", "Current reading"],
                ["full", "With 24h history"],
              ] as const
            ).map(([v, label]) => (
              <button
                key={v}
                type="button"
                aria-pressed={view === v}
                onClick={() => setView(v)}
                className={cn(
                  "rounded px-2.5 py-1 text-xs font-medium transition-colors",
                  view === v
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                {label}
              </button>
            ))}
          </div>
          <Button type="button" variant="outline" size="sm" onClick={copy}>
            {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
            {copied ? "Copied" : "Copy JSON"}
          </Button>
          <Button asChild variant="outline" size="sm">
            <a href="/api/water-level" target="_blank" rel="noopener noreferrer">
              <ExternalLink aria-hidden="true" />
              Open API
            </a>
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <pre
          className="max-h-96 overflow-auto rounded-lg border bg-muted p-4 font-mono text-xs leading-relaxed text-foreground"
          data-testid="json-output"
          tabIndex={0}
          aria-label="Water level data in JSON format"
        >
          {json}
        </pre>
      </CardContent>
    </Card>
  );
}
