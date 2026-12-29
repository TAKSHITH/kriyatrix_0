import { describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";

import { ServiceCard } from "@/components/service-card";
import { ProcessSteps, ProjectsComingSoon, WhyChooseUs } from "@/components/sections";
import { SiteFooter } from "@/components/site-footer";
import { WaterDashboard } from "@/components/water-level/water-dashboard";
import { services } from "@/lib/services";
import { getHistory, type WaterReading } from "@/lib/simulator";

describe("marketing sections", () => {
  it("renders a service card with image alt text and an Explore category link", () => {
    const s = services[0];
    render(<ServiceCard service={s} />);
    expect(screen.getByRole("heading", { name: s.title })).toBeInTheDocument();
    expect(screen.getByAltText(s.image.alt)).toBeInTheDocument();
    const link = screen.getByRole("link", { name: `Explore category: ${s.title}` });
    expect(link).toHaveAttribute("href", `/services/${s.slug}`);
  });

  it("renders all five reasons and five process steps", () => {
    render(
      <>
        <WhyChooseUs />
        <ProcessSteps />
      </>,
    );
    expect(screen.getByRole("heading", { name: "Engineering-based approach" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Clear communication" })).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(5);
    expect(screen.getByRole("heading", { name: "Testing and handover" })).toBeInTheDocument();
  });

  it("shows the projects notice without any images presented as completed work", () => {
    render(<ProjectsComingSoon />);
    const notice = screen.getByTestId("projects-notice");
    expect(within(notice).getByRole("heading", { name: "Project Images Coming Soon" })).toBeInTheDocument();
    expect(within(notice).queryAllByRole("img")).toHaveLength(0);
  });

  it("footer states that photos are illustrative stock images", () => {
    render(<SiteFooter />);
    expect(screen.getByText(/illustrative stock images/i)).toBeInTheDocument();
  });
});

function snapshot(levelPercent: number, pumpOn: boolean, status: WaterReading["status"]) {
  const t = Date.UTC(2026, 0, 1, 6, 0);
  return {
    reading: {
      timestamp: new Date(t).toISOString(),
      levelPercent,
      litres: levelPercent * 10,
      capacityLitres: 1000,
      pumpOn,
      status,
    },
    history: getHistory(t),
  };
}

describe("water dashboard", () => {
  it.each([
    [12.5, true, "low", "Low", "Running"],
    [55, false, "normal", "Normal", "Off"],
    [94.2, false, "full", "Full", "Off"],
  ] as const)("renders %s%% as %s", (level, pump, status, label, pumpLabel) => {
    render(<WaterDashboard snapshot={snapshot(level, pump, status)} />);
    expect(screen.getByTestId("water-dashboard")).toHaveAttribute("data-status", status);
    expect(screen.getByTestId("status-badge")).toHaveTextContent(label);
    expect(screen.getByTestId("pump-badge")).toHaveTextContent(pumpLabel);
    expect(screen.getByTestId("level-value")).toHaveTextContent(`${level.toFixed(1)}%`);
    expect(screen.getByRole("meter", { name: "Tank water level" })).toHaveAttribute(
      "aria-valuenow",
      String(level),
    );
    expect(screen.getByText("Demo data")).toBeInTheDocument();
  });
});

describe("feature icons", () => {
  it("renders an icon for every feature without throwing", async () => {
    const { FeatureIcon } = await import("@/components/feature-icon");
    for (const s of services) {
      for (const f of s.features) {
        const { container, unmount } = render(<FeatureIcon name={f.icon} />);
        expect(container.querySelector("svg"), `${s.slug}: ${f.icon}`).not.toBeNull();
        unmount();
      }
    }
  });
});
