import { LimeDot } from "@/components/ui/LimeDot";
import { Reveal } from "@/components/ui/Reveal";

const dimDot = <span style={{ color: "var(--text-dimmer)" }}>·</span>;

export function ThreeDoors() {
  return (
    <section className="section doors" id="doors" aria-label="Three doors, one app">
      <div className="container">
        <Reveal className="doors-head">
          <div className="eyebrow">
            Three&nbsp;doors{dimDot}One&nbsp;app
          </div>
          <h2 className="display display-xl">
            Which one are you
            <LimeDot />
          </h2>
          <p>
            FORGE is built around how you actually train. Pick your door — the app
            shapes itself around you.
          </p>
        </Reveal>

        <div className="doors-grid">
          {/* Door 1 — Beginners */}
          <Reveal className="door">
            <div className="door-num">01 / FOR BEGINNERS</div>
            <h3>
              Let the coach
              <br />
              decide
              <LimeDot />
            </h3>
            <p>
              Tell FORGE your goal, your days, your equipment. The AI builds your
              week, your meals, your numbers. You just show up and train.
            </p>
            <div className="door-link">Start with the AI</div>
            <div className="door-mini-phone">
              <div className="mini-frame">
                <div className="mini-screen mini-onboarding">
                  <div className="ob-step">STEP 01 / 05</div>
                  <div className="ob-q">What&apos;s the goal?</div>
                  <div className="mini-opt selected">
                    <span className="mini-opt-name">Bulk</span>
                    <span className="mini-opt-dot"></span>
                  </div>
                  <div className="mini-opt">
                    <span className="mini-opt-name">Cut</span>
                    <span className="mini-opt-dot"></span>
                  </div>
                  <div className="mini-opt">
                    <span className="mini-opt-name">Maintain</span>
                    <span className="mini-opt-dot"></span>
                  </div>
                  <div className="mini-opt">
                    <span className="mini-opt-name">Get Fit</span>
                    <span className="mini-opt-dot"></span>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Door 2 — Trainers */}
          <Reveal className="door">
            <div className="door-num">02 / FOR TRAINERS</div>
            <h3>
              Track every
              <br />
              rep
              <LimeDot />
            </h3>
            <p>
              Bring your routine. Log every set. Watch your numbers move.
              Progressive overload is automatic — you just lift.
            </p>
            <div className="door-link">Track my training</div>
            <div className="door-mini-phone">
              <div className="mini-frame">
                <div className="mini-screen mini-workout">
                  <div className="mw-head">
                    <div className="mw-title">Push Day</div>
                    <div className="mw-timer">12:43</div>
                  </div>
                  <div className="mw-ex">
                    <div className="mw-ex-name">
                      Bench Press <span>4×8 · 70kg</span>
                    </div>
                    <div className="mw-sets">
                      <div className="mw-set done">✓</div>
                      <div className="mw-set done">✓</div>
                      <div className="mw-set done">✓</div>
                      <div className="mw-set done">✓</div>
                    </div>
                  </div>
                  <div className="mw-ex active">
                    <div className="mw-ex-name">
                      Overhead Press <span>4×8 · 40kg</span>
                    </div>
                    <div className="mw-sets">
                      <div className="mw-set done">✓</div>
                      <div className="mw-set done">✓</div>
                      <div className="mw-set">3</div>
                      <div className="mw-set">4</div>
                    </div>
                  </div>
                  <div className="mw-ex">
                    <div className="mw-ex-name">
                      Incline DB <span>3×10 · 22kg</span>
                    </div>
                    <div className="mw-sets">
                      <div className="mw-set">1</div>
                      <div className="mw-set">2</div>
                      <div className="mw-set">3</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Door 3 — Creators */}
          <Reveal className="door">
            <div className="door-num">03 / FOR CREATORS</div>
            <h3>
              Publish your
              <br />
              work
              <LimeDot />
            </h3>
            <p>
              Turn your routine into a plan. Upload demo clips. Share with a
              six-character code. Build an audience that actually trains.
            </p>
            <div className="door-link">Become a creator</div>
            <div className="door-mini-phone">
              <div className="mini-frame">
                <div className="mini-screen mini-creator">
                  <div className="mc-head">
                    <div className="mc-avatar">J</div>
                    <div>
                      <div className="mc-name">Joel W.</div>
                      <div className="mc-handle">@JOELW</div>
                    </div>
                  </div>
                  <div className="mc-stats">
                    <div>
                      <div className="mc-stat-val">
                        12
                        <LimeDot />
                      </div>
                      <div className="mc-stat-lbl">PLANS</div>
                    </div>
                    <div>
                      <div className="mc-stat-val">3.4K</div>
                      <div className="mc-stat-lbl">SAVES</div>
                    </div>
                    <div>
                      <div className="mc-stat-val">827</div>
                      <div className="mc-stat-lbl">FANS</div>
                    </div>
                  </div>
                  <div className="mc-plan">
                    <div className="mc-plan-code">XK7R2M</div>
                    <div className="mc-plan-title">PPL · Hypertrophy</div>
                  </div>
                  <div className="mc-plan">
                    <div className="mc-plan-code">PWR5DY</div>
                    <div className="mc-plan-title">5 Day Power Builder</div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
