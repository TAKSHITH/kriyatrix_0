/**
 * Deterministic water tank simulator for the demo dashboard.
 * The level is a pure function of time, so server render, API and tests agree.
 *
 * Cycle (180 min): the pump fills the tank from 15% to 95% in 40 min,
 * then household use drains it back to 15% over 140 min.
 */

export type TankStatus = "low" | "normal" | "full";

export type WaterReading = {
  timestamp: string;
  levelPercent: number;
  litres: number;
  capacityLitres: number;
  pumpOn: boolean;
  status: TankStatus;
};

export type HistoryPoint = { timestamp: string; levelPercent: number };

export const TANK_CAPACITY_LITRES = 1000;
export const LOW_THRESHOLD = 20;
export const FULL_THRESHOLD = 90;

const CYCLE_MIN = 180;
const FILL_MIN = 40;
const MIN_LEVEL = 15;
const MAX_LEVEL = 95;

export function getStatus(levelPercent: number): TankStatus {
  if (levelPercent < LOW_THRESHOLD) return "low";
  if (levelPercent > FULL_THRESHOLD) return "full";
  return "normal";
}

function phaseMinutes(timeMs: number) {
  const minutes = timeMs / 60_000;
  return ((minutes % CYCLE_MIN) + CYCLE_MIN) % CYCLE_MIN;
}

export function levelAt(timeMs: number): number {
  const phase = phaseMinutes(timeMs);
  const range = MAX_LEVEL - MIN_LEVEL;
  const base =
    phase < FILL_MIN
      ? MIN_LEVEL + (range * phase) / FILL_MIN
      : MAX_LEVEL - (range * (phase - FILL_MIN)) / (CYCLE_MIN - FILL_MIN);
  // Small deterministic ripple, like sensor noise.
  const ripple = Math.sin(timeMs / 47_000) * 0.6;
  const value = Math.min(100, Math.max(0, base + ripple));
  return Math.round(value * 10) / 10;
}

export function pumpOnAt(timeMs: number): boolean {
  return phaseMinutes(timeMs) < FILL_MIN;
}

export function getReading(timeMs: number): WaterReading {
  const levelPercent = levelAt(timeMs);
  return {
    timestamp: new Date(timeMs).toISOString(),
    levelPercent,
    litres: Math.round((levelPercent / 100) * TANK_CAPACITY_LITRES),
    capacityLitres: TANK_CAPACITY_LITRES,
    pumpOn: pumpOnAt(timeMs),
    status: getStatus(levelPercent),
  };
}

/** Readings every `stepMinutes` over the last `hours`, oldest first, ending at `timeMs`. */
export function getHistory(timeMs: number, hours = 24, stepMinutes = 30): HistoryPoint[] {
  const stepMs = stepMinutes * 60_000;
  const end = Math.floor(timeMs / stepMs) * stepMs;
  const count = Math.floor((hours * 60) / stepMinutes);
  return Array.from({ length: count + 1 }, (_, i) => {
    const t = end - (count - i) * stepMs;
    return { timestamp: new Date(t).toISOString(), levelPercent: levelAt(t) };
  });
}

export type WaterLevelSnapshot = { reading: WaterReading; history: HistoryPoint[] };

export function getSnapshot(timeMs: number): WaterLevelSnapshot {
  return { reading: getReading(timeMs), history: getHistory(timeMs) };
}

/** Snapshot for the current time. Call only at request time (after `connection()`). */
export function getCurrentSnapshot(): WaterLevelSnapshot {
  return getSnapshot(Date.now());
}
