import ClimateInsights from "@/components/ClimateInsights";
import MealPlanner from "@/components/MealPlanner";
import PrintAction from "@/components/PrintAction";
import RoutinePlanner from "@/components/RoutinePlanner";
import WeeklyFocus from "@/components/WeeklyFocus";

export default function Page() {
  return (
    <main className="page">
      <section className="hero">
        <span className="hero__badge">Ahmedabad Wellness Stack</span>
        <h1 className="hero__title">
          Craft a resilient routine and diet for Ahmedabad&apos;s rhythm.
        </h1>
        <p className="hero__lead">
          This planner syncs your day with the city&apos;s climate, food culture,
          and workday cadence. Switch between weekday and weekend modes, toggle
          nutrition focus, and adopt micro-habits that thrive in Gujarat&apos;s
          dry heat.
        </p>
        <div className="hero__meta">
          <span>
            🕒 Recommended: <strong>7.5 hours sleep</strong> &middot;{" "}
            <strong>2.5 L hydration</strong>
          </span>
          <span>
            📍 Location optimized for <strong>Ahmedabad, India</strong>
          </span>
          <span>
            🌡️ Heat strategy: <strong>Move before 8 AM &amp; after 6 PM</strong>
          </span>
        </div>
      </section>

      <div className="grid grid--two">
        <RoutinePlanner />
        <MealPlanner />
      </div>

      <div className="grid" style={{ marginTop: "24px" }}>
        <ClimateInsights />
        <WeeklyFocus />
      </div>

      <aside className="cta-bar">
        <div className="cta-bar__content">
          <p className="tagline">Accountability Loop</p>
          <h2 className="cta-bar__title">
            Need a print version or weekly check-ins?
          </h2>
          <p className="hero__lead" style={{ fontSize: "1rem", margin: 0 }}>
            Export this plan to PDF, sync with your Google Calendar, and set
            Tuesday/Friday reminders to review progress. Consistency beats
            intensity.
          </p>
        </div>
        <PrintAction />
      </aside>

      <p className="footer-note">
        Always consult a physician or registered dietician before making major
        lifestyle changes. Adapt portion sizes to your energy needs.
      </p>
    </main>
  );
}
