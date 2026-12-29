/**
 * Interactive demo state for the Live Demo page. Runs only in the visitor's
 * browser; it never changes the shared simulated data from /api/water-level.
 */
import {
  FULL_THRESHOLD,
  LOW_THRESHOLD,
  TANK_CAPACITY_LITRES,
  getStatus,
  type WaterReading,
} from "@/lib/simulator";

export type DemoState = {
  levelPercent: number;
  pumpOn: boolean;
  /** true: the controller switches the pump automatically. false: manual control. */
  auto: boolean;
  timeMs: number;
};

/** % per second while the pump runs, and % per second of household use. */
export const FILL_RATE = 2;
export const USE_RATE = 0.6;

const clamp = (v: number) => Math.min(100, Math.max(0, Math.round(v * 10) / 10));

/** Apply the controller's rule: start below the low threshold, stop above the full threshold. */
export function applyAuto(s: DemoState): DemoState {
  if (!s.auto) return s;
  if (s.levelPercent < LOW_THRESHOLD && !s.pumpOn) return { ...s, pumpOn: true };
  if (s.levelPercent > FULL_THRESHOLD && s.pumpOn) return { ...s, pumpOn: false };
  return s;
}

/** Advance the demo by `seconds`. */
export function stepDemo(s: DemoState, seconds = 1): DemoState {
  const delta = (s.pumpOn ? FILL_RATE : 0) - USE_RATE;
  return applyAuto({
    ...s,
    levelPercent: clamp(s.levelPercent + delta * seconds),
    timeMs: s.timeMs + seconds * 1000,
  });
}

/** Simulate a burst of water use (named draw*, not use*, so it isn't mistaken for a React hook). */
export function drawWater(s: DemoState, amount = 15): DemoState {
  return applyAuto({ ...s, levelPercent: clamp(s.levelPercent - amount) });
}

export function fromReading(r: WaterReading, timeMs: number): DemoState {
  return { levelPercent: r.levelPercent, pumpOn: r.pumpOn, auto: true, timeMs };
}

export function toReading(s: DemoState): WaterReading {
  return {
    timestamp: new Date(s.timeMs).toISOString(),
    levelPercent: s.levelPercent,
    litres: Math.round((s.levelPercent / 100) * TANK_CAPACITY_LITRES),
    capacityLitres: TANK_CAPACITY_LITRES,
    pumpOn: s.pumpOn,
    status: getStatus(s.levelPercent),
  };
}
