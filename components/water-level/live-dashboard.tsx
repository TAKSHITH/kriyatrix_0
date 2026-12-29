"use client";

import { useEffect, useState } from "react";
import { Droplet, Power, PowerOff, RotateCcw, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { JsonPanel } from "@/components/water-level/json-panel";
import { WaterDashboard } from "@/components/water-level/water-dashboard";
import {
  applyAuto,
  drawWater,
  fromReading,
  stepDemo,
  toReading,
  type DemoState,
} from "@/lib/demo-control";
import type { WaterLevelSnapshot } from "@/lib/simulator";

const POLL_MS = 5000;
const DEMO_TICK_MS = 1000;

/**
 * Hydrates with the server-rendered snapshot and polls the API (live data).
 * Any control button switches to an interactive demo that runs in this browser only.
 */
export function LiveDashboard({ initial }: { initial: WaterLevelSnapshot }) {
  const [live, setLive] = useState(initial);
  const [connected, setConnected] = useState(true);
  const [demo, setDemo] = useState<DemoState | null>(null);
  const interactive = demo !== null;

  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();

    async function poll() {
      try {
        const res = await fetch("/api/water-level", {
          cache: "no-store",
          signal: controller.signal,
        });
        if (!res.ok) throw new Error(String(res.status));
        const data = (await res.json()) as WaterLevelSnapshot;
        if (!cancelled) {
          setLive({ reading: data.reading, history: data.history });
          setConnected(true);
        }
      } catch {
        if (!cancelled && !controller.signal.aborted) setConnected(false);
      }
    }

    const id = setInterval(poll, POLL_MS);
    return () => {
      cancelled = true;
      controller.abort();
      clearInterval(id);
    };
  }, []);

  // While the interactive demo runs, advance the tank once per second.
  useEffect(() => {
    if (!interactive) return;
    const id = setInterval(() => {
      setDemo((s) => (s ? stepDemo(s, DEMO_TICK_MS / 1000) : s));
    }, DEMO_TICK_MS);
    return () => clearInterval(id);
  }, [interactive]);

  /** Start the interactive demo from the current live reading (if needed), then apply a change. */
  function update(change: (s: DemoState) => DemoState) {
    const now = Date.now();
    setDemo((s) => change(s ?? fromReading(live.reading, now)));
  }

  const snapshot: WaterLevelSnapshot = demo
    ? { reading: toReading(demo), history: live.history }
    : live;
  const pumpMode = demo && !demo.auto ? "manual" : "auto";
  const autoActive = demo?.auto === true;
  const manualOn = demo !== null && !demo.auto && demo.pumpOn;
  const manualOff = demo !== null && !demo.auto && !demo.pumpOn;

  return (
    <div className="grid gap-6">
      <WaterDashboard
        snapshot={snapshot}
        live={{ connected }}
        mode={interactive ? "interactive" : "live"}
        pumpMode={pumpMode}
      />

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="size-5 text-primary" aria-hidden="true" />
            <h2>Try the controls</h2>
          </CardTitle>
          <CardDescription>
            Switch the pump by hand or let the controller decide. Pressing a button starts an
            interactive demo in your browser; it does not change the shared live data.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-3">
          <Button
            type="button"
            variant={autoActive ? "default" : "outline"}
            aria-pressed={autoActive}
            onClick={() => update((s) => applyAuto({ ...s, auto: true }))}
          >
            <Sparkles aria-hidden="true" />
            Auto
          </Button>
          <Button
            type="button"
            variant={manualOn ? "default" : "outline"}
            aria-pressed={manualOn}
            onClick={() => update((s) => ({ ...s, auto: false, pumpOn: true }))}
          >
            <Power aria-hidden="true" />
            Pump ON
          </Button>
          <Button
            type="button"
            variant={manualOff ? "default" : "outline"}
            aria-pressed={manualOff}
            onClick={() => update((s) => ({ ...s, auto: false, pumpOn: false }))}
          >
            <PowerOff aria-hidden="true" />
            Pump OFF
          </Button>
          <Button type="button" variant="outline" onClick={() => update((s) => drawWater(s))}>
            <Droplet aria-hidden="true" />
            Use water (−15%)
          </Button>
          {interactive && (
            <Button type="button" variant="ghost" onClick={() => setDemo(null)}>
              <RotateCcw aria-hidden="true" />
              Back to live data
            </Button>
          )}
        </CardContent>
      </Card>

      <JsonPanel snapshot={snapshot} source={interactive ? "interactive" : "live"} />
    </div>
  );
}
