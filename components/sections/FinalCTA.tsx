import { LimeDot } from "@/components/ui/LimeDot";
import { Reveal } from "@/components/ui/Reveal";
import { StoreButton } from "@/components/ui/StoreButton";

const stats = [
  { lbl: "PRICE", val: <>Free<LimeDot /></> },
  { lbl: "SUBSCRIPTION", val: <>None<LimeDot /></> },
  { lbl: "TESTFLIGHT RATING", val: <>4.8 ★</> },
  { lbl: "LAUNCH", val: <>Q1 2026</> },
];

export function FinalCTA() {
  return (
    <section className="final-cta" id="download" aria-label="Download FORGE">
      <div className="container">
        <Reveal as="h2">
          Stop guessing
          <LimeDot />
          <br />
          Start training
          <LimeDot />
        </Reveal>

        <Reveal className="final-ctas">
          <StoreButton icon="⌘" small="DOWNLOAD ON" big="App Store" primary />
          <StoreButton icon="▶" small="GET IT ON" big="Google Play" />
        </Reveal>

        <Reveal className="final-stats">
          {stats.map((s, i) => (
            <div className="final-stat" key={i}>
              <div className="final-stat-lbl">{s.lbl}</div>
              <div className="final-stat-val">{s.val}</div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
