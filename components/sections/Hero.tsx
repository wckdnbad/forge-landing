import { LimeDot } from "@/components/ui/LimeDot";
import { StoreButton } from "@/components/ui/StoreButton";

const dimDot = <span style={{ color: "var(--text-dimmer)" }}>·</span>;

const stats = [
  { val: "3", label: "Personas, one app" },
  { val: "5", label: "Local staples, built in" },
  { val: "0", label: "Subscription required" },
];

export function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-content">
            <div className="eyebrow">
              AI&nbsp;COACHED{dimDot}BUILT&nbsp;IN&nbsp;GHANA{dimDot}
              <b>SHIPPING&nbsp;SOON</b>
            </div>

            <h1 className="display display-mega hero-headline">
              Where strength
              <br />
              is built
              <LimeDot />
            </h1>

            <p className="hero-sub">
              AI-built plans for beginners. Sharp tracking for trainers. A stage
              for creators. One app.
            </p>

            <div className="hero-ctas">
              <StoreButton icon="⌘" small="DOWNLOAD ON" big="App Store" primary />
              <StoreButton icon="▶" small="GET IT ON" big="Google Play" />
            </div>

            <div className="hero-stats">
              {stats.map((s) => (
                <div className="hero-stat" key={s.label}>
                  <div className="hero-stat-val">
                    {s.val}
                    <LimeDot />
                  </div>
                  <div className="hero-stat-lbl">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-visual">
            {/* Floating coach card */}
            <div className="float-card float-card--coach">
              <div className="fc-eyebrow">COACH · AFTER PUSH DAY</div>
              <div className="fc-text">
                &ldquo;That extra rep on bench was the goal. Next session, we go
                for 82.5kg.&rdquo;
              </div>
              <div className="fc-meta">10:42 PM · 2 MIN AGO</div>
            </div>

            {/* Hero phone */}
            <div className="hero-phone">
              <div className="hero-screen">
                <div className="status-bar">
                  <span>9:41</span>
                  <div className="icons">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>

                <div className="hsg-row">
                  <div>
                    <div className="hsg-lbl">MON · 10 NOV</div>
                    <div className="hsg-name">Hey, Joel.</div>
                  </div>
                  <div className="hsg-avatar">J</div>
                </div>

                <div className="hsg-tag">→ PUSH DAY</div>

                <div className="hsg-card">
                  <div className="hsg-eyebrow">TODAY&apos;S SESSION</div>
                  <div className="hsg-title">
                    Chest, Shoulders
                    <br />
                    &amp; Triceps
                  </div>
                  <div className="hsg-meta">
                    <span>
                      <b>6</b> exercises
                    </span>
                    <span>
                      <b>~55</b> min
                    </span>
                  </div>
                </div>

                <div className="hsg-stats">
                  <div className="hsg-stat">
                    <div className="hsg-stat-lbl">CALORIES</div>
                    <div className="hsg-stat-val">
                      2,840<span>/3,200</span>
                    </div>
                    <div className="hsg-bar">
                      <div className="hsg-bar-fill" style={{ width: "88%" }}></div>
                    </div>
                  </div>
                  <div className="hsg-stat">
                    <div className="hsg-stat-lbl">PROTEIN</div>
                    <div className="hsg-stat-val">
                      142<span>/180g</span>
                    </div>
                    <div className="hsg-bar">
                      <div className="hsg-bar-fill" style={{ width: "78%" }}></div>
                    </div>
                  </div>
                </div>

                <div className="hsg-coach">
                  <b>COACH</b>
                  You PR&apos;d bench last week. Today, match the top set, then add
                  a rep.
                </div>
              </div>
            </div>

            {/* Floating share-code card */}
            <div className="float-card float-card--code">
              <div className="fc-eyebrow">SHARED ROUTINE</div>
              <div className="fc-code">XK7R2M</div>
              <div className="fc-creator">Push Pull Legs · Hypertrophy</div>
              <div className="fc-saves">@kk.lifts · 1,247 saves</div>
            </div>
          </div>
        </div>
      </div>

      <div className="scroll-marker">SCROLL · 01 / 09</div>
    </section>
  );
}
