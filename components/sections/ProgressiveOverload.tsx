import { LimeDot } from "@/components/ui/LimeDot";
import { Reveal } from "@/components/ui/Reveal";

const sessions = [
  { date: "OCT 18", weight: "70" },
  { date: "OCT 22", weight: "72.5" },
  { date: "OCT 26", weight: "75" },
  { date: "OCT 30", weight: "77.5" },
  { date: "NOV 03", weight: "80" },
];

export function ProgressiveOverload() {
  return (
    <section className="section overload" aria-label="Progressive overload">
      <div className="container">
        <Reveal className="overload-head">
          <div className="eyebrow">02 / Progression</div>
          <h2 className="display display-xl">
            The math is done.
            <br />
            You just lift
            <LimeDot />
          </h2>
          <p>
            Every session, your next target weight is calculated from your last
            five. Hit your reps, the bar goes up. Miss any, you hold. Simple.
            Honest.
          </p>
        </Reveal>

        <div className="overload-grid">
          {/* Code panel */}
          <Reveal className="code-panel">
            <div className="code-bar">
              <span className="code-bar-name">// overload.engine</span>
              <span className="code-bar-tag">EVALUATING NEXT SESSION ↗</span>
            </div>
            <div className="code-body">
              <span className="code-line">
                <span className="code-comment">// The rule. No mystery.</span>
              </span>
              <span className="code-line">
                <span className="code-key">if</span> all_reps_completed:
              </span>
              <span className="code-line indent">
                <span className="code-key">if</span> exercise.is_upper_body:
              </span>
              <span className="code-line indent" style={{ paddingLeft: "56px" }}>
                target_weight += <span className="code-num">2.5</span>{" "}
                <span className="code-comment">// kg</span>
              </span>
              <span className="code-line indent">
                <span className="code-key">elif</span> exercise.is_lower_body:
              </span>
              <span className="code-line indent" style={{ paddingLeft: "56px" }}>
                target_weight += <span className="code-num">5.0</span>{" "}
                <span className="code-comment">// kg</span>
              </span>
              <span className="code-line">
                <span className="code-key">else</span>:
              </span>
              <span className="code-line indent">
                target_weight ={" "}
                <span className="code-string">&quot;hold and try again&quot;</span>
              </span>
              <br />
              <span className="code-line">
                <span className="code-comment">
                  // Your last five sessions decide.
                </span>
              </span>
              <span className="code-line">
                <span className="code-comment">
                  // Not your mood. Not your guess.
                </span>
              </span>
              <span className="code-line">
                <span className="code-comment">// The math.</span>
              </span>
            </div>
          </Reveal>

          {/* Exercise card */}
          <Reveal className="exercise-card">
            <div className="ex-head">
              <div>
                <div className="ex-eyebrow">BENCH PRESS</div>
                <div className="ex-name">
                  80
                  <span
                    style={{
                      fontFamily: "var(--mono)",
                      fontSize: "18px",
                      color: "var(--text-dim)",
                      fontWeight: 600,
                    }}
                  >
                    kg
                  </span>
                </div>
                <div className="ex-sub">LAST 5 SESSIONS · 4×8 TARGET</div>
              </div>
              <div className="ex-status">
                <div className="ex-status-lbl">NEXT SESSION</div>
                <div className="ex-status-val">
                  82.5
                  <span
                    style={{
                      fontFamily: "var(--mono)",
                      fontSize: "14px",
                      color: "var(--text-dim)",
                      fontWeight: 600,
                    }}
                  >
                    kg
                  </span>
                </div>
              </div>
            </div>

            <div className="ex-chart">
              <div className="ex-chart-overlay">WEIGHT × REPS COMPLETED</div>
              <svg viewBox="0 0 400 160" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#d4ff3a" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#d4ff3a" stopOpacity="0" />
                  </linearGradient>
                  <pattern
                    id="grid"
                    width="80"
                    height="40"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 80 0 L 0 0 0 40"
                      fill="none"
                      stroke="rgba(255,255,255,0.04)"
                      strokeWidth="1"
                    />
                  </pattern>
                </defs>
                <rect width="400" height="160" fill="url(#grid)" />
                <path
                  d="M 30,110 L 100,100 L 170,90 L 240,75 L 310,55 L 370,30 L 370,160 L 30,160 Z"
                  fill="url(#chartGrad)"
                />
                <path
                  d="M 30,110 L 100,100 L 170,90 L 240,75 L 310,55 L 370,30"
                  fill="none"
                  stroke="#d4ff3a"
                  strokeWidth="2"
                />
                <circle cx="30" cy="110" r="3" fill="#d4ff3a" />
                <circle cx="100" cy="100" r="3" fill="#d4ff3a" />
                <circle cx="170" cy="90" r="3" fill="#d4ff3a" />
                <circle cx="240" cy="75" r="3" fill="#d4ff3a" />
                <circle cx="310" cy="55" r="3" fill="#d4ff3a" />
                <circle cx="370" cy="30" r="5" fill="#d4ff3a" />
                <circle cx="370" cy="30" r="10" fill="#d4ff3a" opacity="0.2" />
              </svg>
            </div>

            <div className="ex-sessions">
              {sessions.map((s) => (
                <div className="ex-session success" key={s.date}>
                  <div className="ex-session-date">{s.date}</div>
                  <div className="ex-session-weight">
                    {s.weight}
                    <span>kg</span>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
