"use client";

import { useState } from "react";
import { LimeDot } from "@/components/ui/LimeDot";
import { Reveal } from "@/components/ui/Reveal";

type Plan = {
  code: string;
  diff: string;
  title: React.ReactNode;
  creator: string;
  desc: string;
  days: string;
  saves: string;
  featured?: boolean;
};

const plans: Plan[] = [
  {
    code: "XK7R2M",
    diff: "BULK · INTERMEDIATE",
    title: (
      <>
        Push Pull Legs.
        <br />
        Hypertrophy.
      </>
    ),
    creator: "@KK.LIFTS",
    desc: "Six-day split focused on muscle growth. Each session 60–75 min. Compound first, isolation last.",
    days: "6",
    saves: "2,847",
    featured: true,
  },
  {
    code: "PWR5DY",
    diff: "BULK · INTERMEDIATE",
    title: (
      <>
        5 Day Power
        <br />
        Builder.
      </>
    ),
    creator: "@KK.LIFTS",
    desc: "For lifters who want to put weight on the bar. Compound-focused with progressive overload baked in.",
    days: "5",
    saves: "1,924",
  },
  {
    code: "FBEG3X",
    diff: "FIT · BEGINNER",
    title: (
      <>
        Full Body
        <br />
        3x a Week.
      </>
    ),
    creator: "@STUDIOFITNESSGH",
    desc: "The classic starting program. Three full-body sessions. Big movements, manageable volume.",
    days: "3",
    saves: "4,103",
  },
  {
    code: "CUT4DY",
    diff: "CUT · INTERMEDIATE",
    title: <>Cut &amp; Maintain.</>,
    creator: "@JOELW",
    desc: "Four sessions a week designed to hold strength while in a calorie deficit. Volume calibrated for fatigue.",
    days: "4",
    saves: "1,562",
  },
  {
    code: "LEGDAY",
    diff: "BULK · ADVANCED",
    title: <>Brutal Legs.</>,
    creator: "@KK.LIFTS",
    desc: "One day a week. Two hours. High volume. For lifters who already train their legs hard and want more.",
    days: "1",
    saves: "912",
  },
  {
    code: "HOME6X",
    diff: "FIT · BEGINNER",
    title: (
      <>
        Home Body.
        <br />
        No Gym.
      </>
    ),
    creator: "@STUDIOFITNESSGH",
    desc: "Six days. Bodyweight and a single set of dumbbells. Built for people training at home or travelling.",
    days: "6",
    saves: "2,189",
  },
];

export function Explore() {
  const [code, setCode] = useState("");

  // No-op: validate + open the shared plan when the backend exists.
  const handleOpen = () => {};

  return (
    <section
      className="section section--tight"
      id="explore"
      aria-label="Explore shared plans"
    >
      <div className="container">
        <Reveal className="sect-head">
          <div>
            <div className="eyebrow">04 / Explore</div>
            <h2 className="display display-xl sect-title">
              Share a plan in
              <br />
              six characters
              <LimeDot />
            </h2>
          </div>
          <p className="sect-body">
            Every plan gets a code. Type it in, save the plan, train it tomorrow.
            Discover what works for people training like you.
          </p>
        </Reveal>

        <div className="explore-grid">
          {plans.map((p) => (
            <Reveal
              className={`explore-card${p.featured ? " featured" : ""}`}
              key={p.code}
            >
              <div className="ex-code-row">
                <div className="ex-code">{p.code}</div>
                <div className="ex-diff">{p.diff}</div>
              </div>
              <div className="ex-title">{p.title}</div>
              <div className="ex-creator">{p.creator}</div>
              <div className="ex-desc">{p.desc}</div>
              <div className="ex-foot">
                <span>
                  <b>{p.days}</b> {p.days === "1" ? "DAY" : "DAYS"}
                </span>
                <span>
                  <b>{p.saves}</b> SAVES
                </span>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="code-entry">
          <div className="code-entry-text">
            <h4>Got a code from a friend?</h4>
            <p>Type it in. Save the plan. Train it tomorrow.</p>
          </div>
          <div className="code-entry-form">
            <input
              className="code-input"
              type="text"
              placeholder="XXXXXX"
              maxLength={6}
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              aria-label="Plan code"
            />
            <button className="code-submit" onClick={handleOpen}>
              Open plan
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
