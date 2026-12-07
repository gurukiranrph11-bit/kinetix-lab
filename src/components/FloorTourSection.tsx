"use client";

import { Suspense, useState } from "react";
import dynamic from "next/dynamic";
import { Box, Thermometer, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useLabUI } from "@/components/providers/LabUIProvider";
import { FLOOR_ZONES } from "@/data/kinetixData";
import { cn } from "@/lib/utils";

const FloorTour3DScene = dynamic(
  () => import("@/components/three/FloorTour3DScene"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-center">
        <div className="h-10 w-10 rounded-full border-2 border-[#FF441A]/30 border-t-[#FF441A] animate-spin" />
        <p className="font-mono-metric text-xs text-[#B8AEA8]">
          LOADING 3D FLOORPLAN...
        </p>
      </div>
    ),
  }
);

export function FloorTourSection() {
  const { demoTier } = useLabUI();
  const [activeZoneId, setActiveZoneId] = useState(FLOOR_ZONES[0].id);
  const zone = FLOOR_ZONES.find((z) => z.id === activeZoneId) ?? FLOOR_ZONES[0];

  return (
    <section
      id="floor-tour"
      className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20 sm:pt-28"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <p className="font-mono-metric text-xs uppercase tracking-widest text-[#FF441A] mb-2">
            18,000 SQ FT ARCHITECTURE
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            3D Virtual Floor Tour
          </h2>
        </div>
        <p className="text-sm text-[#B8AEA8] max-w-md">
          Click any zone tab or 3D wing on the isometric floorplan to inspect climate, equipment, and capacity.
        </p>
      </div>

      {/* Full-width Liquid Glass Card */}
      <div className="liquid-glass rounded-3xl p-5 sm:p-8 space-y-6">
        {/* Zone Tabs */}
        <div
          className="flex flex-wrap items-center gap-2.5"
          role="tablist"
          aria-label="Facility Zones"
        >
          {FLOOR_ZONES.map((item) => {
            const isActive = item.id === zone.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveZoneId(item.id)}
                className={cn(
                  "rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer",
                  isActive
                    ? "bg-[#FF441A] text-white shadow-[0_10px_28px_-8px_rgba(255,68,26,0.75)]"
                    : "liquid-glass liquid-glass-hover text-[#B8AEA8] hover:text-white"
                )}
              >
                {item.name}
              </button>
            );
          })}
        </div>

        {/* 3D Slot Container */}
        <div className="relative">
          <div
            id="floor-tour-3d-canvas"
            className="h-[420px] w-full rounded-2xl border border-white/15 bg-[#160E0B]/70 overflow-hidden relative"
          >
            {demoTier === "3d" ? (
              <Suspense
                fallback={
                  <div className="flex h-full w-full items-center justify-center font-mono-metric text-xs text-[#B8AEA8]">
                    INITIALIZING ISOMETRIC 3D FLOOR...
                  </div>
                }
              >
                <FloorTour3DScene
                  activeZoneId={activeZoneId}
                  onSelectZone={setActiveZoneId}
                />
              </Suspense>
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FF441A]/15 border border-[#FF441A]/35 text-[#FF441A] mb-3">
                  <Box className="h-7 w-7" />
                </div>
                <h3 className="font-display text-2xl font-bold text-white">
                  {zone.name}
                </h3>
                <p className="mt-2 max-w-lg text-sm text-[#B8AEA8] leading-relaxed">
                  {zone.description}
                </p>
              </div>
            )}
          </div>

          {/* Non-intrusive HUD Overlay */}
          <div className="pointer-events-none absolute inset-x-0 top-0 flex flex-wrap items-center justify-between gap-3 p-4 sm:p-5">
            <Badge variant="default" className="text-[11px]">
              {zone.subtitle}
            </Badge>
            <div className="hidden sm:flex flex-wrap items-center gap-2">
              {zone.highlights.map((tag) => (
                <Badge key={tag} variant="glass" className="text-[11px]">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>

          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#0D0806]/65 backdrop-blur-md px-4 sm:px-6 py-3 rounded-b-2xl font-mono-metric text-xs text-[#B8AEA8]">
            <span>FOOTPRINT: <strong className="text-white">{zone.area}</strong></span>
            <span className="inline-flex items-center gap-1.5">
              <Thermometer className="h-3.5 w-3.5 text-[#FF441A]" />
              CLIMATE: <strong className="text-white">{zone.temperature}</strong>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Users className="h-3.5 w-3.5 text-[#FF441A]" />
              MAX CAP: <strong className="text-white">{zone.capacity}</strong>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
