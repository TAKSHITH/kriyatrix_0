"use client";

import { Droplets, Gauge, Power } from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { siteConfig } from "@/lib/site-config";
import {
  FULL_THRESHOLD,
  LOW_THRESHOLD,
  type TankStatus,
  type WaterLevelSnapshot,
} from "@/lib/simulator";
import { cn } from "@/lib/utils";

const timeFmt = new Intl.DateTimeFormat("en-IN", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: siteConfig.timeZone,
});
const fullFmt = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium",
  timeStyle: "medium",
  timeZone: siteConfig.timeZone,
});

const statusMeta: Record<
  TankStatus,
  { label: string; variant: "destructive" | "success" | "default"; fill: string; hint: string }
> = {
  low: {
    label: "Low",
    variant: "destructive",
    fill: "bg-red-500",
    hint: `Below ${LOW_THRESHOLD}%. The controller starts the pump.`,
  },
  normal: {
    label: "Normal",
    variant: "default",
    fill: "bg-blue-500",
    hint: `Between ${LOW_THRESHOLD}% and ${FULL_THRESHOLD}%.`,
  },
  full: {
    label: "Full",
    variant: "success",
    fill: "bg-emerald-500",
    hint: `Above ${FULL_THRESHOLD}%. The controller stops the pump.`,
  },
};

/** Status text with a colored dot. Deliberately not button-shaped, because it isn't clickable. */
function StatusLabel({
  dot,
  children,
  testId,
}: {
  dot: string;
  children: React.ReactNode;
  testId: string;
}) {
  return (
    <p className="flex items-center gap-2 text-xl font-semibold" data-testid={testId}>
      <span className={cn("size-3 rounded-full", dot)} aria-hidden="true" />
      {children}
    </p>
  );
}

const statusDot: Record<TankStatus, string> = {
  low: "bg-red-500",
  normal: "bg-blue-500",
  full: "bg-emerald-500",
};

export function WaterDashboard({
  snapshot,
  live,
  mode = "live",
  pumpMode = "auto",
}: {
  snapshot: WaterLevelSnapshot;
  live?: { connected: boolean };
  /** "interactive": readings come from the visitor's demo controls, not the shared feed. */
  mode?: "live" | "interactive";
  pumpMode?: "auto" | "manual";
}) {
  const { reading, history } = snapshot;
  const meta = statusMeta[reading.status];
  const chartData = history.map((p) => ({
    time: timeFmt.format(new Date(p.timestamp)),
    level: p.levelPercent,
  }));
  // History is in 30-minute steps; add the current reading so the end of the chart moves live.
  const last = history[history.length - 1];
  if (!last || Date.parse(reading.timestamp) > Date.parse(last.timestamp)) {
    chartData.push({ time: "Now", level: reading.levelPercent });
  }

  let statusHint = meta.hint;
  if (pumpMode === "manual" && reading.pumpOn && reading.levelPercent >= 100) {
    statusHint = "Tank full and the pump is still running. In Auto mode the controller stops it at 90%.";
  } else if (pumpMode === "manual" && !reading.pumpOn && reading.levelPercent <= 0) {
    statusHint = "Tank empty. In Auto mode the controller starts the pump below 20%.";
  } else if (pumpMode === "manual") {
    statusHint = `${meta.hint.split(".")[0]}. Manual mode: the controller is not switching the pump.`;
  }

  return (
    <div
      className="grid gap-6"
      data-testid="water-dashboard"
      data-status={reading.status}
      data-mode={mode}
    >
      <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
        <Badge variant="warning">Demo data</Badge>
        <Badge variant={mode === "interactive" ? "accent" : "outline"} data-testid="mode-badge">
          {mode === "interactive" ? "Interactive demo" : "Live data"}
        </Badge>
        <span>
          Last reading:{" "}
          <time dateTime={reading.timestamp}>{fullFmt.format(new Date(reading.timestamp))}</time>
        </span>
        {mode === "interactive" ? (
          <span>Your changes only affect this browser.</span>
        ) : (
          live && (
            <span className="flex items-center gap-1.5">
              <span
                className={cn(
                  "size-2 rounded-full",
                  live.connected ? "animate-pulse bg-emerald-500" : "bg-slate-400",
                )}
                aria-hidden="true"
              />
              {live.connected ? "Live, updates every 5 seconds" : "Reconnecting…"}
            </span>
          )
        )}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:row-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Droplets className="size-5 text-primary" aria-hidden="true" />
              <h2>Overhead tank</h2>
            </CardTitle>
            <CardDescription>Capacity {reading.capacityLitres.toLocaleString("en-IN")} L</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center gap-4">
            <div
              role="meter"
              aria-label="Tank water level"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={reading.levelPercent}
              aria-valuetext={`${reading.levelPercent}% (${meta.label})`}
              className="relative h-64 w-36 overflow-hidden rounded-b-2xl rounded-t-md border-4 border-slate-300 bg-slate-100"
            >
              <div
                className={cn("absolute inset-x-0 bottom-0 transition-[height] duration-1000", meta.fill)}
                style={{ height: `${reading.levelPercent}%` }}
              />
              {[25, 50, 75].map((m) => (
                <div
                  key={m}
                  className="absolute inset-x-0 border-t border-dashed border-slate-400/70"
                  style={{ bottom: `${m}%` }}
                  aria-hidden="true"
                >
                  <span className="absolute right-1 -top-4 text-[10px] text-slate-600">
                    {m}%
                  </span>
                </div>
              ))}
            </div>
            <p className="text-4xl font-bold tabular-nums" data-testid="level-value">
              {reading.levelPercent.toFixed(1)}%
            </p>
            <p className="text-muted-foreground">
              {reading.litres.toLocaleString("en-IN")} L of {reading.capacityLitres.toLocaleString("en-IN")} L
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Gauge className="size-5 text-primary" aria-hidden="true" />
              <h2>Status</h2>
            </CardTitle>
          </CardHeader>
          <CardContent className="grid gap-2">
            <StatusLabel dot={statusDot[reading.status]} testId="status-badge">
              {meta.label}
            </StatusLabel>
            <p className="text-sm text-muted-foreground" data-testid="status-hint">
              {statusHint}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Power className="size-5 text-primary" aria-hidden="true" />
              <h2>Pump</h2>
            </CardTitle>
          </CardHeader>
          <CardContent className="grid gap-2">
            <StatusLabel
              dot={reading.pumpOn ? "animate-pulse bg-emerald-500" : "bg-slate-400"}
              testId="pump-badge"
            >
              {reading.pumpOn ? "Running" : "Off"}
            </StatusLabel>
            <p className="text-sm text-muted-foreground">
              {pumpMode === "manual" ? "Manual mode. " : "Auto mode. "}
              {reading.pumpOn
                ? "Filling the tank from the sump."
                : pumpMode === "manual"
                  ? "Switched off by hand."
                  : "Waiting until the level drops."}
            </p>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>
              <h2>Last 24 hours</h2>
            </CardTitle>
            <CardDescription>Tank level (%), every 30 minutes, plus the current reading</CardDescription>
          </CardHeader>
          <CardContent>
            {/* CSS classes override Recharts' fixed SVG colors so the chart uses the site colors. */}
            <div
              className="h-64 w-full [&_.recharts-cartesian-axis-tick-value]:fill-muted-foreground [&_.recharts-cartesian-grid_line]:stroke-border"
              aria-hidden="true"
            >
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
                  <defs>
                    <linearGradient id="levelFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#2563eb" stopOpacity={0.5} />
                      <stop offset="100%" stopColor="#2563eb" stopOpacity={0.05} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="time" tick={{ fontSize: 11 }} interval={7} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} unit="%" />
                  <Tooltip
                    formatter={(v) => [`${v}%`, "Level"]}
                    contentStyle={{
                      background: "var(--card)",
                      border: "1px solid var(--border)",
                      borderRadius: 8,
                      color: "var(--foreground)",
                    }}
                    labelStyle={{ color: "var(--muted-foreground)" }}
                  />
                  <ReferenceLine y={LOW_THRESHOLD} stroke="#ef4444" strokeDasharray="4 4" />
                  <ReferenceLine y={FULL_THRESHOLD} stroke="#10b981" strokeDasharray="4 4" />
                  <Area
                    type="monotone"
                    dataKey="level"
                    stroke="#3b82f6"
                    strokeWidth={2}
                    fill="url(#levelFill)"
                    isAnimationActive={false}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <p className="sr-only">
              Over the last 24 hours the level ranged from{" "}
              {Math.min(...history.map((h) => h.levelPercent))}% to{" "}
              {Math.max(...history.map((h) => h.levelPercent))}%.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
