import { describe, expect, it } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";

import { LiveDashboard } from "@/components/water-level/live-dashboard";
import {
  FILL_RATE,
  USE_RATE,
  applyAuto,
  drawWater,
  stepDemo,
  toReading,
  type DemoState,
} from "@/lib/demo-control";
import { getSnapshot } from "@/lib/simulator";

const base: DemoState = { levelPercent: 50, pumpOn: false, auto: true, timeMs: 0 };

describe("demo control logic", () => {
  it("fills while the pump runs and drains otherwise", () => {
    expect(stepDemo({ ...base, pumpOn: true }, 1).levelPercent).toBeCloseTo(50 + FILL_RATE - USE_RATE);
    expect(stepDemo(base, 1).levelPercent).toBeCloseTo(50 - USE_RATE);
    expect(stepDemo(base, 1).timeMs).toBe(1000);
  });

  it("auto mode starts the pump below 20% and stops it above 90%", () => {
    expect(applyAuto({ ...base, levelPercent: 19 }).pumpOn).toBe(true);
    expect(applyAuto({ ...base, levelPercent: 91, pumpOn: true }).pumpOn).toBe(false);
    expect(applyAuto({ ...base, levelPercent: 50 }).pumpOn).toBe(false);
  });

  it("manual mode never switches the pump and the level stays within 0-100%", () => {
    let s: DemoState = { ...base, auto: false, pumpOn: true, levelPercent: 99 };
    for (let i = 0; i < 10; i++) s = stepDemo(s);
    expect(s.pumpOn).toBe(true);
    expect(s.levelPercent).toBe(100);
    s = drawWater({ ...base, auto: false, levelPercent: 5 }, 15);
    expect(s.levelPercent).toBe(0);
    expect(s.pumpOn).toBe(false);
  });

  it("builds a consistent reading", () => {
    const r = toReading({ ...base, levelPercent: 95 });
    expect(r.status).toBe("full");
    expect(r.litres).toBe(950);
  });
});

describe("LiveDashboard controls and JSON", () => {
  const initial = getSnapshot(Date.UTC(2026, 0, 1, 1, 0));

  it("Pump ON switches to an interactive demo with the pump running", () => {
    render(<LiveDashboard initial={initial} />);
    expect(screen.getByTestId("mode-badge")).toHaveTextContent("Live data");

    fireEvent.click(screen.getByRole("button", { name: /Pump ON/ }));

    expect(screen.getByTestId("mode-badge")).toHaveTextContent("Interactive demo");
    expect(screen.getByTestId("pump-badge")).toHaveTextContent("Running");
    expect(screen.getByRole("button", { name: /Pump ON/ })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByTestId("json-output").textContent).toContain('"pumpOn": true');
    expect(screen.getByTestId("json-output").textContent).toContain('"source": "interactive"');
  });

  it("Use water lowers the level and Back to live data restores the feed", () => {
    render(<LiveDashboard initial={initial} />);
    const before = initial.reading.levelPercent;

    fireEvent.click(screen.getByRole("button", { name: /Use water/ }));
    const after = Number(screen.getByTestId("level-value").textContent?.replace("%", ""));
    expect(after).toBeCloseTo(Math.max(0, before - 15), 0);

    fireEvent.click(screen.getByRole("button", { name: /Back to live data/ }));
    expect(screen.getByTestId("mode-badge")).toHaveTextContent("Live data");
    expect(screen.getByTestId("level-value")).toHaveTextContent(`${before.toFixed(1)}%`);
  });

  it("JSON view can include the 24-hour history", () => {
    render(<LiveDashboard initial={initial} />);
    expect(screen.getByTestId("json-output").textContent).not.toContain('"history"');
    act(() => {
      fireEvent.click(screen.getByRole("button", { name: "With 24h history" }));
    });
    const parsed = JSON.parse(screen.getByTestId("json-output").textContent ?? "{}");
    expect(parsed.history).toHaveLength(initial.history.length);
    expect(parsed.reading.levelPercent).toBe(initial.reading.levelPercent);
  });
});
