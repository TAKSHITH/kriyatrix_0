"use client";

import { useEffect, useState } from "react";

import { WaterDashboard } from "@/components/water-level/water-dashboard";
import type { WaterLevelSnapshot } from "@/lib/simulator";

const POLL_MS = 5000;

/** Hydrates with the server-rendered snapshot, then polls the API. */
export function LiveDashboard({ initial }: { initial: WaterLevelSnapshot }) {
  const [snapshot, setSnapshot] = useState(initial);
  const [connected, setConnected] = useState(true);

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
          setSnapshot({ reading: data.reading, history: data.history });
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

  return <WaterDashboard snapshot={snapshot} live={{ connected }} />;
}
