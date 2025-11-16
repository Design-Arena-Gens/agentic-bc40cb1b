"use client";

import type { ClimateTip } from "@/lib/planner";
import { climateTips } from "@/lib/planner";

export default function ClimateInsights() {
  return (
    <section className="card">
      <header className="card__content">
        <p className="tagline">City Intelligence</p>
        <h2 className="card__title">Ahmedabad Climate Guardrails</h2>
        <p className="card__subtitle">
          Four science-backed guardrails keep you energized despite heat waves and
          fluctuating air quality.
        </p>
      </header>

      <ul className="tip-list card__content">
        {climateTips.map((tip: ClimateTip) => (
          <li className="tip-item" key={tip.label}>
            <strong style={{ display: "block", marginBottom: "6px" }}>
              {tip.label}
            </strong>
            <span>{tip.description}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
