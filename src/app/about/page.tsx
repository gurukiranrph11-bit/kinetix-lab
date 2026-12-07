"use client";

import { Award, Building2, Flame, ShieldCheck, Zap } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useLabUI } from "@/components/providers/LabUIProvider";
import { COACH_PROFILES } from "@/data/kinetixData";

const FACILITY_STATS = [
  { label: "Facility Footprint", value: "18,000", unit: "SQ FT" },
  { label: "Calibrated Racks", value: "12", unit: "ELEIKO BAYS" },
  { label: "Olympic Lap Pool", value: "25m", unit: "6 OZONE LANES" },
  { label: "Thermal Contrast", value: "90°C / 4°C", unit: "SAUNA & PLUNGE" },
];

export default function AboutPage() {
  const { openTrial } = useLabUI();

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10 pb-24 space-y-20">
      <div className="relative rounded-3xl border border-white/15 bg-[#120A07] p-5 sm:p-8 lg:p-10 overflow-hidden shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]">
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full opacity-60 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, #C24512 0%, #7A2B0C 45%, transparent 75%)",
          }}
        />
        <Navbar />

        <div className="relative z-10 mt-12 max-w-3xl space-y-5">
          <Badge variant="default">
            <Zap className="h-3.5 w-3.5 fill-[#FF441A]" />
            ABOUT KINETIX LAB
          </Badge>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
            Engineered Where Heavy Iron Meets Sports Science
          </h1>
          <p className="text-base sm:text-lg text-[#B8AEA8] leading-relaxed">
            Founded by former Olympic strength coaches and biomechanists, KINETIX LAB eliminates guesswork from training. Every rack, sled lane, swim pace light, and thermal recovery suite is calibrated for measurable human output.
          </p>
        </div>

        <div className="relative z-10 mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {FACILITY_STATS.map((stat) => (
            <div
              key={stat.label}
              className="liquid-glass rounded-2xl p-5 space-y-1.5"
            >
              <p className="font-mono-metric text-xs text-[#FF441A]">
                {stat.unit}
              </p>
              <p className="font-mono-metric text-2xl sm:text-3xl font-bold text-white">
                {stat.value}
              </p>
              <p className="text-xs sm:text-sm text-[#B8AEA8]">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="liquid-glass rounded-3xl p-7 space-y-3">
          <Building2 className="h-6 w-6 text-[#FF441A]" />
          <h2 className="font-display text-xl font-bold text-white">
            Zero-Compromise Architecture
          </h2>
          <p className="text-sm text-[#B8AEA8] leading-relaxed">
            Built across 18,000 sq ft of acoustic-damped concrete, shock-absorbent sprint turf, and obsidian-glass partitions designed to keep you locked in.
          </p>
        </div>
        <div className="liquid-glass rounded-3xl p-7 space-y-3">
          <Flame className="h-6 w-6 text-[#FF441A]" />
          <h2 className="font-display text-xl font-bold text-white">
            Force-Plate Telemetry
          </h2>
          <p className="text-sm text-[#B8AEA8] leading-relaxed">
            Track peak power in watts, left-to-right limb symmetry, bar velocity, and VO2 thresholds—never train blind again.
          </p>
        </div>
        <div className="liquid-glass rounded-3xl p-7 space-y-3">
          <ShieldCheck className="h-6 w-6 text-[#FF441A]" />
          <h2 className="font-display text-xl font-bold text-white">
            Contrast Recovery Protocol
          </h2>
          <p className="text-sm text-[#B8AEA8] leading-relaxed">
            High output demands deliberate down-regulation. Transition directly from the lifting floor to our 90°C sauna and 4°C cold plunge suite.
          </p>
        </div>
      </section>

      <section className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="font-mono-metric text-xs uppercase tracking-widest text-[#FF441A] mb-2">
              COACHING ROSTER
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Certified Performance Specialists
            </h2>
          </div>
          <Button type="button" onClick={() => openTrial()}>
            Train With Our Team »
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {COACH_PROFILES.map((coach) => (
            <div
              key={coach.name}
              className="liquid-glass liquid-glass-hover rounded-3xl p-7 flex flex-col justify-between gap-5"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#FF441A] to-[#7A2B0C] border border-white/20 font-display text-base font-extrabold text-white">
                    {coach.initials}
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-white">
                      {coach.name}
                    </h3>
                    <p className="text-sm text-[#FF441A] font-medium">
                      {coach.role}
                    </p>
                    <p className="font-mono-metric text-xs text-[#B8AEA8] mt-0.5">
                      {coach.credentials}
                    </p>
                  </div>
                </div>
                <Badge variant="glass" className="shrink-0 text-[11px]">
                  <Award className="h-3 w-3 text-[#FF441A]" />
                  {coach.metric}
                </Badge>
              </div>

              <div className="space-y-2 border-t border-white/10 pt-4">
                <p className="font-mono-metric text-xs text-white/80">
                  SPECIALTY: {coach.specialty}
                </p>
                <p className="text-sm text-[#B8AEA8] leading-relaxed">
                  {coach.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
