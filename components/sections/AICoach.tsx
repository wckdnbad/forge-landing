import { LimeDot } from "@/components/ui/LimeDot";
import { Reveal } from "@/components/ui/Reveal";

export function AICoach() {
  return (
    <section className="section" id="coach" aria-label="The AI coach">
      <div className="container">
        <div className="coach-grid">
          <Reveal className="coach-content">
            <div className="eyebrow">01 / The&nbsp;Coach</div>
            <h2 className="display display-xl">
              It knows
              <br />
              your last
              <br />
              session
              <LimeDot />
            </h2>
            <p>
              After every workout, Claude writes you a personal note. It sees the
              weight you moved, the reps you missed, the PR you hit. It&apos;s
              specific. It&apos;s there.
            </p>

            <div className="coach-quote-block">
              <div className="coach-quote-eyebrow">COACH RESPONSE · 10:42 PM</div>
              <div className="coach-quote">
                &ldquo;That extra rep on bench was the goal. Next session, we go
                for <em>82.5kg</em>.&rdquo;
              </div>
              <div className="coach-quote-meta">
                <span>
                  <b>SESSION:</b> PUSH DAY
                </span>
                <span>
                  <b>VOLUME:</b> 4,840KG
                </span>
                <span>
                  <b>PRs:</b> 1 NEW
                </span>
              </div>
            </div>

            <div className="coach-attrs">
              <div className="coach-attr">
                <div className="coach-attr-eyebrow">→ KNOWS</div>
                <div className="coach-attr-text">
                  Your PRs
                  <br />
                  and pattern
                </div>
              </div>
              <div className="coach-attr">
                <div className="coach-attr-eyebrow">→ TRACKS</div>
                <div className="coach-attr-text">
                  Your weekly
                  <br />
                  volume
                </div>
              </div>
              <div className="coach-attr">
                <div className="coach-attr-eyebrow">→ WRITES</div>
                <div className="coach-attr-text">
                  Personally,
                  <br />
                  every time
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal className="coach-phone-wrap">
            <div className="coach-phone">
              <div className="coach-screen">
                <div className="status-bar">
                  <span>9:41</span>
                  <div className="icons">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>

                <div className="cs-eyebrow">SESSION COMPLETE</div>
                <div className="cs-title">
                  Strong work,
                  <br />
                  Joel.
                </div>
                <div className="cs-sub">Here&apos;s how it went.</div>

                <div className="cs-stats">
                  <div className="cs-stat">
                    <div className="cs-stat-lbl">DURATION</div>
                    <div className="cs-stat-val">
                      52<span> MIN</span>
                    </div>
                  </div>
                  <div className="cs-stat">
                    <div className="cs-stat-lbl">VOLUME</div>
                    <div className="cs-stat-val">
                      4,840<span> KG</span>
                    </div>
                  </div>
                  <div className="cs-stat">
                    <div className="cs-stat-lbl">SETS</div>
                    <div className="cs-stat-val">
                      18<span> / 18</span>
                    </div>
                  </div>
                  <div className="cs-stat">
                    <div className="cs-stat-lbl">PRs</div>
                    <div className="cs-stat-val">
                      1<span> NEW</span>
                    </div>
                  </div>
                </div>

                <div className="cs-pr">
                  <div className="cs-pr-eyebrow">⚡ NEW PERSONAL RECORD</div>
                  <div className="cs-pr-text">Bench Press · 80kg × 8 reps</div>
                </div>

                <div className="cs-coach">
                  <b>COACH</b>
                  That extra rep on bench was the goal. Next session, we go for
                  82.5kg.
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
