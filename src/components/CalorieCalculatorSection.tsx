"use client";

import { useMemo, useState } from "react";
import { Calculator, Flame } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { useLabUI } from "@/components/providers/LabUIProvider";

type GoalType = "cut" | "maintain" | "bulk";

export function CalorieCalculatorSection() {
  const { openTrial } = useLabUI();
  const [age, setAge] = useState(28);
  const [weight, setWeight] = useState(78);
  const [height, setHeight] = useState(180);
  const [activity, setActivity] = useState(1.55);
  const [goal, setGoal] = useState<GoalType>("maintain");

  const results = useMemo(() => {
    const safeAge = Math.min(85, Math.max(15, age || 28));
    const safeWeight = Math.min(200, Math.max(40, weight || 78));
    const safeHeight = Math.min(225, Math.max(130, height || 180));

    // Mifflin-St Jeor baseline
    const bmr = 10 * safeWeight + 6.25 * safeHeight - 5 * safeAge + 5;
    const maintenance = Math.round(bmr * activity);

    let dailyCalories = maintenance;
    let planTitle = "Pro Performance Recomp";
    let badgeText = "MAINTENANCE";

    if (goal === "cut") {
      dailyCalories = Math.max(1400, maintenance - 450);
      planTitle = "Metabolic Cut + Contrast Recovery";
      badgeText = "LEAN CUT (-450 KCAL)";
    } else if (goal === "bulk") {
      dailyCalories = maintenance + 350;
      planTitle = "Hypertrophy Strength Block";
      badgeText = "LEAN BULK (+350 KCAL)";
    }

    const protein = Math.round(safeWeight * 2.2);
    const fats = Math.round((dailyCalories * 0.25) / 9);
    const carbs = Math.max(60, Math.round((dailyCalories - protein * 4 - fats * 9) / 4));

    return {
      dailyCalories,
      protein,
      carbs,
      fats,
      planTitle,
      badgeText,
    };
  }, [age, weight, height, activity, goal]);

  return (
    <section
      id="calculator"
      className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20 sm:pt-28"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <p className="font-mono-metric text-xs uppercase tracking-widest text-[#FF441A] mb-2">
            METABOLIC TELEMETRY
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Fitness &amp; Calorie Calculator
          </h2>
        </div>
        <p className="text-sm text-[#B8AEA8] max-w-md">
          Dial in daily energy intake and macronutrient targets calibrated to your training load.
        </p>
      </div>

      {/* 2-Column Liquid Glass Card */}
      <div className="liquid-glass rounded-3xl p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left: Biometric Inputs */}
        <div className="lg:col-span-6 space-y-5 flex flex-col justify-center">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label
                htmlFor="calc-age"
                className="block font-mono-metric text-xs uppercase tracking-wider text-[#B8AEA8]"
              >
                Age
              </label>
              <Input
                id="calc-age"
                type="number"
                min={15}
                max={85}
                value={age}
                onChange={(e) => setAge(Number(e.target.value))}
                className="font-mono-metric"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="calc-weight"
                className="block font-mono-metric text-xs uppercase tracking-wider text-[#B8AEA8]"
              >
                Weight (kg)
              </label>
              <Input
                id="calc-weight"
                type="number"
                min={40}
                max={200}
                value={weight}
                onChange={(e) => setWeight(Number(e.target.value))}
                className="font-mono-metric"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="calc-height"
                className="block font-mono-metric text-xs uppercase tracking-wider text-[#B8AEA8]"
              >
                Height (cm)
              </label>
              <Input
                id="calc-height"
                type="number"
                min={130}
                max={225}
                value={height}
                onChange={(e) => setHeight(Number(e.target.value))}
                className="font-mono-metric"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label
                htmlFor="calc-activity"
                className="block font-mono-metric text-xs uppercase tracking-wider text-[#B8AEA8]"
              >
                Activity Level
              </label>
              <Select
                id="calc-activity"
                value={String(activity)}
                onChange={(e) => setActivity(Number(e.target.value))}
              >
                <option value="1.2">Sedentary (Desk / Recovery)</option>
                <option value="1.375">Light (1–2 Sessions / wk)</option>
                <option value="1.55">Moderate (3–5 Sessions / wk)</option>
                <option value="1.725">Athlete (6–7 Sessions / wk)</option>
                <option value="1.9">Elite (Two-a-Day Lab)</option>
              </Select>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="calc-goal"
                className="block font-mono-metric text-xs uppercase tracking-wider text-[#B8AEA8]"
              >
                Goal
              </label>
              <Select
                id="calc-goal"
                value={goal}
                onChange={(e) => setGoal(e.target.value as GoalType)}
              >
                <option value="cut">Cut (-450 kcal)</option>
                <option value="maintain">Maintain (Recomp)</option>
                <option value="bulk">Bulk (+350 kcal)</option>
              </Select>
            </div>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
            <p className="inline-flex items-center gap-2 text-xs text-[#B8AEA8] font-mono-metric">
              <Calculator className="h-4 w-4 text-[#FF441A]" />
              LIVE MIFFLIN-ST JEOR + 2.2G/KG PROTEIN
            </p>
            <Button
              type="button"
              size="sm"
              onClick={() => openTrial(results.planTitle)}
            >
              Lock In Coaching Plan »
            </Button>
          </div>
        </div>

        {/* Right: Sleek Dark Results Panel */}
        <div className="lg:col-span-6 rounded-2xl bg-[#160E0B]/95 border border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] p-6 sm:p-7 flex flex-col justify-between gap-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono-metric text-xs uppercase tracking-wider text-[#FF441A] inline-flex items-center gap-1.5">
              <Flame className="h-3.5 w-3.5" />
              Daily Telemetry Target
            </span>
            <Badge variant="default">{results.badgeText}</Badge>
          </div>

          <div>
            <p className="font-mono-metric text-4xl sm:text-5xl font-bold text-white tracking-tight">
              {results.dailyCalories.toLocaleString()}{" "}
              <span className="text-lg font-medium text-[#B8AEA8]">kcal / day</span>
            </p>
          </div>

          {/* Macro Breakdown */}
          <div className="grid grid-cols-3 gap-3 border-y border-white/10 py-5">
            <div className="rounded-xl bg-white/[0.04] border border-white/10 p-3.5">
              <p className="font-mono-metric text-[11px] text-[#B8AEA8]">PROTEIN</p>
              <p className="font-mono-metric text-xl sm:text-2xl font-bold text-white mt-1">
                {results.protein}g
              </p>
            </div>
            <div className="rounded-xl bg-white/[0.04] border border-white/10 p-3.5">
              <p className="font-mono-metric text-[11px] text-[#B8AEA8]">CARBS</p>
              <p className="font-mono-metric text-xl sm:text-2xl font-bold text-white mt-1">
                {results.carbs}g
              </p>
            </div>
            <div className="rounded-xl bg-white/[0.04] border border-white/10 p-3.5">
              <p className="font-mono-metric text-[11px] text-[#B8AEA8]">FATS</p>
              <p className="font-mono-metric text-xl sm:text-2xl font-bold text-white mt-1">
                {results.fats}g
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <p className="font-mono-metric text-[11px] text-[#B8AEA8]">RECOMMENDED LAB PLAN</p>
              <p className="font-display text-base sm:text-lg font-bold text-white">
                {results.planTitle}
              </p>
            </div>
            <span className="font-mono-metric text-xs text-[#FF441A]">
              4–5 LAB SESSIONS / WK
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
