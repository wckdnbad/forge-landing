import { LimeDot } from "@/components/ui/LimeDot";
import { Reveal } from "@/components/ui/Reveal";

const prs = [
  { name: "Bench Press", val: "80kg · +5" },
  { name: "Squat", val: "100kg · +10" },
  { name: "Deadlift", val: "120kg · +7.5" },
];

const volBars = [35, 48, 42, 58, 50, 68, 60, 78, 72, 88, 82];

export function Progress() {
  return (
    <section className="section" id="progress" aria-label="Progress dashboard">
      <div className="container">
        <Reveal className="progress-head">
          <div>
            <div className="eyebrow">06 / Progress</div>
            <h2 className="display display-xl">
              Every rep counts.
              <br />
              Literally
              <LimeDot />
            </h2>
          </div>
          <p>
            Your weight chart. Your PRs. Your streak. The numbers that prove
            you&apos;re getting stronger, plotted with the care of a system
            that&apos;s actually paying attention.
          </p>
        </Reveal>

        <Reveal className="dashboard">
          <div className="db-row">
            {/* Weight chart */}
            <div className="db-card">
              <div className="db-eyebrow">
                BODY WEIGHT · LAST 90 DAYS <b>TRENDING UP ↗</b>
              </div>
              <div className="db-headline">
                70.2<span>kg</span>
              </div>
              <div className="db-delta">↑ +2.4 KG · ON TRACK FOR BULK</div>
              <div className="db-chart">
                <svg viewBox="0 0 600 110" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="weightGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#d4ff3a" stopOpacity="0.3" />
                      <stop offset="100%" stopColor="#d4ff3a" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M 0,80 L 60,75 L 120,72 L 180,68 L 240,64 L 300,58 L 360,52 L 420,46 L 480,38 L 540,28 L 600,20 L 600,110 L 0,110 Z"
                    fill="url(#weightGrad)"
                  />
                  <path
                    d="M 0,80 L 60,75 L 120,72 L 180,68 L 240,64 L 300,58 L 360,52 L 420,46 L 480,38 L 540,28 L 600,20"
                    fill="none"
                    stroke="#d4ff3a"
                    strokeWidth="2"
                  />
                  <circle cx="600" cy="20" r="4" fill="#d4ff3a" />
                </svg>
              </div>
            </div>

            {/* PRs */}
            <div className="db-card">
              <div className="db-eyebrow">PERSONAL RECORDS</div>
              <div className="db-headline">
                8<LimeDot />
              </div>
              <div className="db-delta">3 THIS MONTH</div>
              <div className="db-prs">
                {prs.map((pr) => (
                  <div className="db-pr" key={pr.name}>
                    <span className="db-pr-name">{pr.name}</span>
                    <span className="db-pr-val">{pr.val}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Streak */}
            <div className="db-card">
              <div className="db-eyebrow">CURRENT STREAK</div>
              <div className="streak-num">
                42
                <LimeDot size={48} />
              </div>
              <div className="streak-lbl">DAYS · ON TRACK</div>
              <div className="streak-dots">
                {Array.from({ length: 7 }).map((_, i) => (
                  <div className="streak-dot on" key={i}></div>
                ))}
              </div>
            </div>
          </div>

          <div className="db-row" style={{ gridTemplateColumns: "1fr" }}>
            {/* Volume */}
            <div
              className="db-card"
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "48px",
              }}
            >
              <div>
                <div className="db-eyebrow">WEEKLY VOLUME</div>
                <div className="vol-num">
                  38,420<span>kg</span>
                </div>
                <div className="db-delta">↑ +12% VS LAST WEEK</div>
              </div>
              <div className="vol-bars" style={{ width: "50%" }}>
                {volBars.map((h, i) => (
                  <div className="vol-bar" style={{ height: `${h}%` }} key={i}></div>
                ))}
                <div className="vol-bar current" style={{ height: "100%" }}></div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
