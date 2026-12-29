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

export function WaterDashboard({
  snapshot,
  live,
}: {
  snapshot: WaterLevelSnapshot;
  live?: { connected: boolean };
}) {
  const { reading, history } = snapshot;
  const meta = statusMeta[reading.status];
  const chartData = history.map((p) => ({
    time: timeFmt.format(new Date(p.timestamp)),
    level: p.levelPercent,
  }));

  return (
    <div className="grid gap-6" data-testid="water-dashboard" data-status={reading.status}>
      <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
        <Badge variant="warning">Demo data</Badge>
        <span>
          Last reading: <time dateTime={reading.timestamp}>{fullFmt.format(new Date(reading.timestamp))}</time>
        </span>
        {live && (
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
              className="relative h-64 w-36 overflow-hidden rounded-b-2xl rounded-t-md border-4 border-slate-300 bg-slate-100 dark:border-slate-600 dark:bg-slate-800"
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
                  <span className="absolute right-1 -top-4 text-[10px] text-slate-600 dark:text-slate-300">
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
            <Badge variant={meta.variant} className="px-3 py-1 text-base" data-testid="status-badge">
              {meta.label}
            </Badge>
            <p className="text-sm text-muted-foreground">{meta.hint}</p>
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
            <Badge
              variant={reading.pumpOn ? "success" : "secondary"}
              className="px-3 py-1 text-base"
              data-testid="pump-badge"
            >
              {reading.pumpOn ? "Running" : "Off"}
            </Badge>
            <p className="text-sm text-muted-foreground">
              {reading.pumpOn ? "Filling the tank from the sump." : "Waiting until the level drops."}
            </p>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>
              <h2>Last 24 hours</h2>
            </CardTitle>
            <CardDescription>Tank level (%), every 30 minutes</CardDescription>
          </CardHeader>
          <CardContent>
            {/* CSS classes override Recharts' fixed SVG colors so the chart follows the theme. */}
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
