"use client";

import { Suspense, useState } from "react";
import dynamic from "next/dynamic";
import { Activity, ArrowRight, Dumbbell, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useLabUI } from "@/components/providers/LabUIProvider";
import {
  MUSCLE_GROUPS,
  TRAINING_GOALS,
  type MuscleGroupId,
  type TrainingGoalId,
} from "@/data/kinetixData";
import { cn } from "@/lib/utils";

const Anatomy3DScene = dynamic(
  () => import("@/components/three/Anatomy3DScene"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-center">
        <div className="h-10 w-10 rounded-full border-2 border-[#FF441A]/30 border-t-[#FF441A] animate-spin" />
        <p className="font-mono-metric text-xs text-[#B8AEA8]">
          LOADING 3D ANATOMY RIG...
        </p>
      </div>
    ),
  }
);

export function MuscleMatcherSection() {
  const { demoTier, openTrial } = useLabUI();
  const [selectedId, setSelectedId] = useState<MuscleGroupId>("chest");
  const [selectedGoal, setSelectedGoal] = useState<TrainingGoalId>("muscle_gain");

  const active = MUSCLE_GROUPS.find((m) => m.id === selectedId) ?? MUSCLE_GROUPS[0];
  const exercises = active.goals[selectedGoal];
  const goalLabel =
    TRAINING_GOALS.find((g) => g.id === selectedGoal)?.label ?? "Muscle Gain";

  return (
    <section
      id="muscle-matcher"
      className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20 sm:pt-28"
    >
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <p className="font-mono-metric text-xs uppercase tracking-widest text-[#FF441A] mb-2">
            PRECISION BIOMECHANICS
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Interactive 3D Muscle &amp; Goal Matcher
          </h2>
        </div>
        <p className="text-sm sm:text-base text-[#B8AEA8] max-w-md">
          Select a muscle group and training goal to rotate the 3D anatomy rig and unlock prescribed sets, reps, rest intervals, and your specialist coach.
        </p>
      </div>

      {/* 2-Column Liquid Glass Panel */}
      <div className="liquid-glass rounded-3xl p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left: Procedural / GLB 3D Anatomy Canvas with Subtle Badge */}
        <div className="lg:col-span-5 relative">
          <div
            id="anatomy-3d-canvas"
            className="h-[460px] w-full rounded-2xl border border-white/15 bg-[#160E0B]/70 overflow-hidden relative"
          >
            {demoTier === "3d" ? (
              <Suspense
                fallback={
                  <div className="flex h-full w-full items-center justify-center font-mono-metric text-xs text-[#B8AEA8]">
                    INITIALIZING 3D CANVAS...
                  </div>
                }
              >
                <Anatomy3DScene selectedId={selectedId} onSelect={setSelectedId} />
              </Suspense>
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                <div className="h-14 w-14 rounded-2xl bg-[#FF441A]/15 border border-[#FF441A]/35 flex items-center justify-center text-[#FF441A] mb-3">
                  <Activity className="h-7 w-7" />
                </div>
                <p className="font-display text-lg font-bold text-white">
                  {active.label}
                </p>
                <p className="font-mono-metric text-xs text-[#B8AEA8] mt-1">
                  {active.anatomyFocus}
                </p>
                <p className="mt-3 font-mono-metric text-[10px] uppercase tracking-wider text-[#FF441A]">
                  {demoTier.toUpperCase()} MODE • SWITCH TO 3D TIER FOR INTERACTIVE TORSO
                </p>
              </div>
            )}
          </div>

          {/* Non-intrusive pointer-events-none HUD badge & footer */}
          <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between gap-2 p-4">
            <Badge variant="glass" className="text-[11px] text-white/90">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF441A] animate-pulse" />
              Interactive 3D Muscle Selector
            </Badge>
            <span className="font-mono-metric text-[10px] text-[#B8AEA8] uppercase tracking-wider">
              {demoTier === "3d" ? "DRAG 360°" : "2D TELEMETRY"}
            </span>
          </div>

          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-white/10 bg-[#0D0806]/65 backdrop-blur-md px-4 py-2.5 rounded-b-2xl font-mono-metric text-xs">
            <span className="text-[#B8AEA8]">
              RECOVERY: <strong className="text-white">{active.recoveryWindow}</strong>
            </span>
            <span className="text-[#FF441A]">
              LOAD INDEX: {active.loadIndex}
            </span>
          </div>
        </div>

        {/* Right: 7 Muscle Pills + Goal Toggle + Exercises + Target Zones + Coach Card */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-5">
          {/* 7 Real Gym Muscle Selector Pills */}
          <div className="space-y-3">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Muscle Groups">
              {MUSCLE_GROUPS.map((group) => {
                const isSelected = group.id === active.id;
                return (
                  <button
                    key={group.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedId(group.id)}
                    className={cn(
                      "rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer",
                      isSelected
                        ? "bg-[#FF441A] text-white shadow-[0_10px_28px_-8px_rgba(255,68,26,0.75)]"
                        : "liquid-glass liquid-glass-hover text-[#B8AEA8] hover:text-white"
                    )}
                  >
                    {group.label}
                  </button>
                );
              })}
            </div>

            {/* Goal Toggle: Muscle Gain | Fat Loss | Strength */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <span className="font-mono-metric text-[11px] uppercase tracking-wider text-[#B8AEA8]">
                Training Goal
              </span>
              <div
                className="liquid-glass inline-flex rounded-full p-1"
                role="group"
                aria-label="Training Goal"
              >
                {TRAINING_GOALS.map((g) => {
                  const activeGoal = g.id === selectedGoal;
                  return (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => setSelectedGoal(g.id)}
                      className={cn(
                        "rounded-full px-3.5 py-1.5 font-mono-metric text-[11px] font-semibold transition-all cursor-pointer",
                        activeGoal
                          ? "bg-[#FF441A] text-white shadow-[0_6px_16px_-4px_rgba(255,68,26,0.65)]"
                          : "text-[#B8AEA8] hover:text-white"
                      )}
                    >
                      {g.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Prescribed Exercises + Target Zones Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            {/* Prescribed Exercises (Sets x Reps & Rest) */}
            <div className="md:col-span-7 rounded-2xl bg-[#160E0B]/80 border border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono-metric text-xs uppercase tracking-wider text-[#FF441A]">
                  {active.label} • {goalLabel}
                </span>
                <Dumbbell className="h-4 w-4 text-[#FF441A]" />
              </div>
              <ul className="space-y-2.5">
                {exercises.map((ex) => (
                  <li
                    key={ex.name}
                    className="flex items-center justify-between gap-3 border-b border-white/10 pb-2.5 last:border-b-0 last:pb-0"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-white truncate">
                        {ex.name}
                      </p>
                      <p className="text-xs text-[#B8AEA8] truncate">{ex.cue}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="block font-mono-metric text-xs font-semibold text-white">
                        {ex.setsReps}
                      </span>
                      <span className="block font-mono-metric text-[10px] text-[#FF441A]">
                        REST {ex.rest}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Target Zones */}
            <div className="md:col-span-5 rounded-2xl bg-[#160E0B]/80 border border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono-metric text-xs uppercase tracking-wider text-[#FF441A]">
                  Target Zones
                </span>
                <ShieldCheck className="h-4 w-4 text-[#FF441A]" />
              </div>
              <p className="font-mono-metric text-[11px] text-white/80 leading-relaxed">
                {active.anatomyFocus}
              </p>
              <ul className="space-y-2 border-t border-white/10 pt-2.5">
                {active.targetZones.map((zone) => (
                  <li key={zone} className="flex items-start gap-2 text-xs text-[#B8AEA8]">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#FF441A] shrink-0" />
                    <span>{zone}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Lead Specialist Coach Card */}
          <div className="rounded-2xl bg-[#160E0B]/85 border border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.15)] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div
                className={cn(
                  "flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br border border-white/20 font-display text-base font-extrabold text-white",
                  active.coach.accentBg
                )}
              >
                {active.coach.initials}
              </div>
              <div>
                <p className="font-mono-metric text-[11px] uppercase tracking-wider text-[#FF441A]">
                  Lead Specialist
                </p>
                <p className="font-display text-lg font-bold text-white">
                  {active.coach.name}
                </p>
                <p className="text-xs sm:text-sm text-[#B8AEA8]">
                  {active.coach.title} • {active.coach.credential}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => openTrial(`${active.label} — ${goalLabel}`)}
              className="liquid-glass liquid-glass-hover inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold text-white shrink-0 cursor-pointer"
            >
              Book Session
              <ArrowRight className="h-3.5 w-3.5 text-[#FF441A]" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
