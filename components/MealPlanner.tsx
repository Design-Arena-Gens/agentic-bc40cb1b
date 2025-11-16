"use client";

import { useMemo, useState } from "react";
import type { FocusType, MealPlan } from "@/lib/planner";
import { mealPlansByFocus } from "@/lib/planner";

const focusOptions: { label: string; value: FocusType; description: string }[] = [
  {
    label: "Balanced Lifestyle",
    value: "balanced",
    description: "Steady energy for professionals juggling long workdays."
  },
  {
    label: "Weight Management",
    value: "weightManagement",
    description: "Lower-calorie plates with high fiber for sustainable fat loss."
  },
  {
    label: "Muscle & Fitness",
    value: "muscleAndFitness",
    description: "Protein-forward meals to rebuild and recover from training."
  }
];

export default function MealPlanner() {
  const [activeFocus, setActiveFocus] = useState<FocusType>("balanced");

  const plan: MealPlan[] = useMemo(
    () => mealPlansByFocus[activeFocus],
    [activeFocus]
  );

  return (
    <section className="card card--teal">
      <header className="card__content">
        <p className="tagline">Nutrition Blueprint</p>
        <h2 className="card__title">Climate-Smart Diet Plan</h2>
        <p className="card__subtitle">
          Gujarati flavors meet modern nutrition science. Rotate between focus
          tracks depending on your current goal.
        </p>
      </header>

      <div className="card__content">
        <div className="tabs" role="tablist" aria-label="Diet focus">
          {focusOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              className={`tab ${
                activeFocus === option.value ? "tab--active" : ""
              }`}
              onClick={() => setActiveFocus(option.value)}
              role="tab"
              aria-selected={activeFocus === option.value}
            >
              {option.label}
            </button>
          ))}
        </div>
        <p style={{ marginTop: "-6px", color: "var(--muted)" }}>
          {focusOptions.find((option) => option.value === activeFocus)?.description}
        </p>
      </div>

      <div className="card__content">
        <ul className="meal-grid">
          {plan.map((meal) => (
            <li key={`${meal.meal}-${meal.time}`} className="stack">
              <div className="stack" style={{ gap: "4px" }}>
                <span className="timeline__time">{meal.time}</span>
                <strong>{meal.meal}</strong>
                <p className="timeline__body" style={{ marginBottom: "4px" }}>
                  {meal.heroDish}
                </p>
                <div className="chip-row">
                  {meal.supportingItems.map((item) => (
                    <span className="chip" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              <div className="stack" style={{ gap: "6px" }}>
                <em style={{ fontStyle: "normal", color: "var(--teal)" }}>
                  Hydration: {meal.hydration}
                </em>
                <div className="chip-row">
                  {meal.focusNotes.map((note) => (
                    <span className="chip chip--sunrise" key={note}>
                      {note}
                    </span>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
