import { LimeDot } from "@/components/ui/LimeDot";
import { Reveal } from "@/components/ui/Reveal";

export function Identity() {
  return (
    <section className="identity" aria-label="Built in Accra">
      <div className="container">
        <Reveal as="div" className="eyebrow">
          07 / Roots
        </Reveal>
        <Reveal as="h2">
          Built in Accra
          <LimeDot />
          <br />
          Made for everyone
          <LimeDot />
        </Reveal>
        <Reveal as="p">
          FORGE started in a Ghanaian gym, with Ghanaian gym friends, eating
          Ghanaian food. That doesn&apos;t shrink the app — it sharpens it. Because
          the platform that knows jollof can also know everything else.
        </Reveal>
      </div>
    </section>
  );
}
