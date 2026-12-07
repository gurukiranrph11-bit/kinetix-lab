"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import {
  ArrowUpRight,
  CheckCircle2,
  Dumbbell,
  Flame,
  Gauge,
  PersonStanding,
  Users,
  Waves,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useLabUI } from "@/components/providers/LabUIProvider";
import { SERVICE_DETAILS } from "@/data/kinetixData";
import { cn } from "@/lib/utils";

const SERVICE_ICONS = [
  PersonStanding,
  Dumbbell,
  Users,
  Waves,
  Gauge,
  Flame,
];

function ServicesGrid() {
  const searchParams = useSearchParams();
  const activeCategory = searchParams.get("category");
  const { openTrial } = useLabUI();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {SERVICE_DETAILS.map((service, idx) => {
        const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
        const highlighted =
          activeCategory &&
          activeCategory.toLowerCase() === service.title.toLowerCase();

        return (
          <div
            key={service.title}
            className={cn(
              "liquid-glass liquid-glass-hover rounded-3xl p-7 flex flex-col justify-between gap-6",
              highlighted &&
                "border-[#FF441A]/75 shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_0_40px_-10px_rgba(255,68,26,0.45)]"
            )}
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FF441A]/15 border border-[#FF441A]/40 text-[#FF441A]">
                  <Icon className="h-6 w-6" />
                </div>
                <Badge variant={highlighted ? "solid" : "glass"} className="text-[11px]">
                  {service.tag}
                </Badge>
              </div>

              <div>
                <p className="font-mono-metric text-xs text-[#FF441A] mb-1">
                  {service.metric}
                </p>
                <h2 className="font-display text-2xl font-bold text-white">
                  {service.title}
                </h2>
                <p className="text-sm text-[#B8AEA8] leading-relaxed mt-2">
                  {service.description}
                </p>
              </div>

              <ul className="space-y-2 border-t border-white/10 pt-4">
                {service.specs.map((spec) => (
                  <li
                    key={spec}
                    className="flex items-center gap-2 text-sm text-white/90"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FF441A]" />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Button
              type="button"
              variant={highlighted ? "default" : "glass"}
              className="w-full justify-between"
              onClick={() => openTrial(service.title)}
            >
              <span>Try {service.title}</span>
              <ArrowUpRight className="h-4 w-4" />
            </Button>
          </div>
        );
      })}
    </div>
  );
}

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10 pb-24 space-y-16">
      <div className="relative rounded-3xl border border-white/15 bg-[#120A07] p-5 sm:p-8 lg:p-10 overflow-hidden shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]">
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full opacity-60 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, #C24512 0%, #7A2B0C 45%, transparent 75%)",
          }}
        />
        <Navbar />

        <div className="relative z-10 mt-12 max-w-3xl space-y-4">
          <Badge variant="default">6 CORE DISCIPLINES</Badge>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
            Training Systems &amp; Lab Services
          </h1>
          <p className="text-base sm:text-lg text-[#B8AEA8] leading-relaxed">
            Every pillar inside KINETIX LAB is integrated—from calibrated barbell strength and coached group sessions to Olympic lap swimming and metabolic conditioning.
          </p>
        </div>
      </div>

      <Suspense fallback={null}>
        <ServicesGrid />
      </Suspense>
    </div>
  );
}
