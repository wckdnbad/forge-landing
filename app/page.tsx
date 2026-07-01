import { Nav } from "@/components/sections/Nav";
import { Hero } from "@/components/sections/Hero";
import { ThreeDoors } from "@/components/sections/ThreeDoors";
import { AICoach } from "@/components/sections/AICoach";
import { ProgressiveOverload } from "@/components/sections/ProgressiveOverload";
import { Creators } from "@/components/sections/Creators";
import { Explore } from "@/components/sections/Explore";
import { Nutrition } from "@/components/sections/Nutrition";
import { Progress } from "@/components/sections/Progress";
import { Identity } from "@/components/sections/Identity";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Footer } from "@/components/sections/Footer";

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <ThreeDoors />
        <AICoach />
        <ProgressiveOverload />
        <Creators />
        <Explore />
        <Nutrition />
        <Progress />
        <Identity />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
