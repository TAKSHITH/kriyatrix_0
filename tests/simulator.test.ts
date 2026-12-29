import { describe, expect, it } from "vitest";

import {
  FULL_THRESHOLD,
  LOW_THRESHOLD,
  getHistory,
  getReading,
  getStatus,
  levelAt,
  pumpOnAt,
} from "@/lib/simulator";

const T0 = Date.UTC(2026, 0, 1, 0, 0, 0); // a cycle boundary
const MIN = 60_000;

describe("water level simulator", () => {
  it("keeps the level between 0 and 100 over several days", () => {
    for (let t = T0; t < T0 + 3 * 24 * 60 * MIN; t += 7 * MIN) {
      const level = levelAt(t);
      expect(level).toBeGreaterThanOrEqual(0);
      expect(level).toBeLessThanOrEqual(100);
    }
  });

  it("classifies status at the thresholds", () => {
    expect(getStatus(LOW_THRESHOLD - 0.1)).toBe("low");
    expect(getStatus(LOW_THRESHOLD)).toBe("normal");
    expect(getStatus(FULL_THRESHOLD)).toBe("normal");
    expect(getStatus(FULL_THRESHOLD + 0.1)).toBe("full");
  });

  it("runs the pump while filling and stops it while draining", () => {
    expect(pumpOnAt(T0 + 10 * MIN)).toBe(true);
    expect(pumpOnAt(T0 + 100 * MIN)).toBe(false);
    expect(levelAt(T0 + 30 * MIN)).toBeGreaterThan(levelAt(T0 + 10 * MIN));
    expect(levelAt(T0 + 150 * MIN)).toBeLessThan(levelAt(T0 + 60 * MIN));
  });

  it("is deterministic", () => {
    expect(getReading(T0 + 12345 * MIN)).toEqual(getReading(T0 + 12345 * MIN));
  });

  it("builds a consistent reading", () => {
    const r = getReading(T0 + 20 * MIN);
    expect(r.litres).toBe(Math.round((r.levelPercent / 100) * r.capacityLitres));
    expect(r.status).toBe(getStatus(r.levelPercent));
  });

  it("returns 24 hours of 30-minute history, oldest first", () => {
    const h = getHistory(T0 + 5 * 24 * 60 * MIN + 7 * MIN);
    expect(h).toHaveLength(49);
    const first = Date.parse(h[0].timestamp);
    const last = Date.parse(h[h.length - 1].timestamp);
    expect(last - first).toBe(24 * 60 * MIN);
    expect(Date.parse(h[1].timestamp) - first).toBe(30 * MIN);
  });
});
