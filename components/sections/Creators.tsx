import { LimeDot } from "@/components/ui/LimeDot";
import { Reveal } from "@/components/ui/Reveal";
import { NoopLink } from "@/components/ui/NoopLink";

export function Creators() {
  return (
    <section className="section" id="creators" aria-label="For creators">
      <div className="container">
        <Reveal className="creators-head">
          <div className="eyebrow">03 / For Creators</div>
          <h2 className="display display-xl">
            A stage for
            <br />
            creators
            <LimeDot />
          </h2>
          <p className="lead">
            Build your training philosophy into a plan. Upload short demo clips
            for every exercise. Share with a six-character code. Build an audience
            that actually trains your routines.
          </p>
        </Reveal>

        <div className="creators-grid">
          {/* Creator profile */}
          <Reveal className="creator-card">
            <div className="creator-top">
              <div className="creator-avatar">K</div>
              <div>
                <div className="creator-name">Jack Sparrow</div>
                <div className="creator-handle">@JS.LIFTS · ACCRA, GH</div>
              </div>
            </div>

            <p className="creator-bio">
              Strength coach. Building functional power through compound movement
              and proper progression. Plans built for real gym life.
            </p>

            <div className="creator-stats">
              <div className="creator-stat">
                <div className="creator-stat-val">14</div>
                <div className="creator-stat-lbl">PLANS</div>
              </div>
              <div className="creator-stat">
                <div className="creator-stat-val">8.2K</div>
                <div className="creator-stat-lbl">SAVES</div>
              </div>
              <div className="creator-stat">
                <div className="creator-stat-val">
                  1.4K
                  <LimeDot />
                </div>
                <div className="creator-stat-lbl">FOLLOWERS</div>
              </div>
            </div>

            <div className="creator-follow">
              <NoopLink className="creator-btn">Follow</NoopLink>
              <NoopLink className="creator-btn ghost">View Plans</NoopLink>
            </div>
          </Reveal>

          {/* Plan with video demo */}
          <Reveal className="plan-feature">
            <div className="video-block">
              <div className="video-tag">DEMO · BENCH PRESS</div>
              <div className="video-play">▶</div>
              <div className="video-duration">0:24</div>
            </div>
            <div className="plan-body">
              <div className="plan-eyebrow-row">
                <span className="plan-code">PWR5DY</span>
                <span className="plan-difficulty">INTERMEDIATE · BULK</span>
              </div>
              <h3 className="plan-title">5 Day Power Builder.</h3>
              <p className="plan-desc">
                Five days a week. Compound focus. Progressive overload baked in.
                Built for lifters who want to put weight on the bar and keep it
                there. Every exercise has a demo clip.
              </p>
              <div className="plan-bottom">
                <div className="plan-meta-row">
                  <span>
                    <b>5</b> DAYS
                  </span>
                  <span>
                    <b>24</b> CLIPS
                  </span>
                  <span>
                    <b>2,847</b> SAVES
                  </span>
                </div>
                <NoopLink className="plan-save-btn">Get Plan</NoopLink>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Monetization banner */}
        <Reveal className="creator-banner">
          <div className="creator-banner-text">
            <div className="creator-banner-eyebrow">→ COMING TO CREATORS</div>
            <h4>Premium plans. Real revenue.</h4>
            <p>
              Sell your best work directly through FORGE. Free to publish. Premium
              when you&apos;re ready.
            </p>
          </div>
          <div className="creator-banner-tag">IN&nbsp;DESIGN</div>
        </Reveal>
      </div>
    </section>
  );
}
