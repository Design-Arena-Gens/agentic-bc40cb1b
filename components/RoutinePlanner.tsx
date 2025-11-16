"use client";

import { useState } from "react";
import type { DayType, RoutineBlock } from "@/lib/planner";
import { routineByDay } from "@/lib/planner";

const dayTypeOptions: { label: string; value: DayType; description: string }[] = [
  {
    label: "High-Performance Weekday",
    value: "weekday",
    description: "Structured for 9-6 schedule with restorative microbreaks."
  },
  {
    label: "Restorative Weekend",
    value: "weekend",
    description: "Social, playful, and mindful to recharge for the week ahead."
  }
];

export default function RoutinePlanner() {
  const [activeDay, setActiveDay] = useState<DayType>("weekday");
  const routine: RoutineBlock[] = routineByDay[activeDay];

  return (
    <section className="card card--sunrise">
      <header className="card__content">
        <p className="tagline">Daily Structure</p>
        <h2 className="card__title">Ahmedabad-Ready Routine</h2>
        <p className="card__subtitle">
          Align your hydration, movement, and meals with Ahmedabad&apos;s heat,
          air quality cycles, and vibrant community life.
        </p>
      </header>

      <div className="card__content">
        <div className="tabs" role="tablist" aria-label="Routine selection">
          {dayTypeOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              className={`tab ${activeDay === option.value ? "tab--active" : ""}`}
              onClick={() => setActiveDay(option.value)}
              role="tab"
              aria-selected={activeDay === option.value}
            >
              {option.label}
            </button>
          ))}
        </div>
        <p style={{ marginTop: "-6px", color: "var(--muted)" }}>
          {dayTypeOptions.find((option) => option.value === activeDay)?.description}
        </p>
      </div>

      <ol className="timeline card__content">
        {routine.map((block) => (
          <li className="timeline__item" key={`${block.time}-${block.title}`}>
            <div className="timeline__time">{block.time}</div>
            <div className="timeline__title">{block.title}</div>
            <p className="timeline__body">{block.description}</p>
            <div className="chip-row" aria-label="Quick tips">
              {block.tips.map((tip) => (
                <span className="chip chip--sunrise" key={tip}>
                  {tip}
                </span>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
