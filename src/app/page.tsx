"use client";

import { HeroSection } from "@/components/HeroSection";
import { MuscleMatcherSection } from "@/components/MuscleMatcherSection";
import { FloorTourSection } from "@/components/FloorTourSection";
import { TimetableSection } from "@/components/TimetableSection";
import { CalorieCalculatorSection } from "@/components/CalorieCalculatorSection";
import { PricingSection } from "@/components/PricingSection";

export default function HomePage() {
  return (
    <div>
      <HeroSection />
      <MuscleMatcherSection />
      <FloorTourSection />
      <TimetableSection />
      <CalorieCalculatorSection />
      <PricingSection />
    </div>
  );
}
