"use client";

import type { WeeklyFocus } from "@/lib/planner";
import { weeklyFocusBlocks } from "@/lib/planner";

export default function WeeklyFocus() {
  return (
    <section className="card">
      <header className="card__content">
        <p className="tagline">Habit Streaks</p>
        <h2 className="card__title">Weekly Anchors for Consistency</h2>
        <p className="card__subtitle">
          Anchor your week around signature rituals so healthy choices become
          automatic and joyful.
        </p>
      </header>

      <div className="card__content">
        <div className="grid">
          {weeklyFocusBlocks.map((focus: WeeklyFocus) => (
            <article
              key={focus.title}
              style={{
                border: "1px solid var(--border)",
                borderRadius: "16px",
                padding: "18px",
                background: "rgba(255,255,255,0.92)",
                backdropFilter: "blur(8px)"
              }}
            >
              <h3 style={{ marginTop: 0 }}>{focus.title}</h3>
              <p className="timeline__body" style={{ marginBottom: "12px" }}>
                {focus.description}
              </p>
              <div className="stack">
                {focus.actionSteps.map((step) => (
                  <span className="chip" key={step}>
                    {step}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
