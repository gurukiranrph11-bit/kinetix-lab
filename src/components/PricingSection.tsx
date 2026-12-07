"use client";

import { Suspense, useState } from "react";
import dynamic from "next/dynamic";
import { CheckCircle2, CreditCard, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useLabUI } from "@/components/providers/LabUIProvider";
import { PRICING_TIERS } from "@/data/kinetixData";
import { cn } from "@/lib/utils";

const VipCard3DScene = dynamic(
  () => import("@/components/three/VipCard3DScene"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center rounded-2xl bg-[#160E0B]/70 border border-white/10 font-mono-metric text-xs text-[#B8AEA8]">
        LOADING 3D VIP PASS...
      </div>
    ),
  }
);

export function PricingSection() {
  const { demoTier, brandName, openTrial } = useLabUI();
  const [billing, setBilling] = useState<"monthly" | "annual">("monthly");

  return (
    <section
      id="membership"
      className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20 sm:pt-28 pb-24"
    >
      {/* Header + Billing Toggle */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <p className="font-mono-metric text-xs uppercase tracking-widest text-[#FF441A] mb-2">
            ACCESS &amp; MEMBERSHIP
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Membership Pricing &amp; 3D VIP Pass
          </h2>
        </div>

        {/* Monthly vs Annual Toggle */}
        <div
          className="liquid-glass inline-flex items-center rounded-full p-1.5 self-start md:self-auto"
          role="group"
          aria-label="Billing Cycle"
        >
          <button
            type="button"
            onClick={() => setBilling("monthly")}
            className={cn(
              "rounded-full px-5 py-2 font-mono-metric text-xs font-semibold transition-all cursor-pointer",
              billing === "monthly"
                ? "bg-[#FF441A] text-white shadow-[0_6px_18px_-4px_rgba(255,68,26,0.65)]"
                : "text-[#B8AEA8] hover:text-white"
            )}
          >
            Monthly
          </button>
          <button
            type="button"
            onClick={() => setBilling("annual")}
            className={cn(
              "rounded-full px-5 py-2 font-mono-metric text-xs font-semibold transition-all cursor-pointer",
              billing === "annual"
                ? "bg-[#FF441A] text-white shadow-[0_6px_18px_-4px_rgba(255,68,26,0.65)]"
                : "text-[#B8AEA8] hover:text-white"
            )}
          >
            Annual <span className="text-white/90">(-20%)</span>
          </button>
        </div>
      </div>

      {/* 3 Pricing Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-end">
        {PRICING_TIERS.map((tier) => {
          const price =
            billing === "monthly" ? tier.monthlyPrice : tier.annualPrice;

          if (tier.featured) {
            return (
              <div key={tier.id} className="space-y-4">
                {/* 3D VIP Pass Slot directly above Black Lab VIP card */}
                <div className="relative rounded-3xl liquid-glass p-2 border-[#FF441A]/35 overflow-hidden">
                  <div id="vip-card-3d" className="h-[220px] w-full">
                    {demoTier === "3d" ? (
                      <Suspense
                        fallback={
                          <div className="flex h-full w-full items-center justify-center font-mono-metric text-xs text-[#B8AEA8]">
                            INITIALIZING 3D VIP PASS...
                          </div>
                        }
                      >
                        <VipCard3DScene brandName={brandName} />
                      </Suspense>
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center rounded-2xl bg-[#160E0B]/75 border border-white/10 p-4 text-center">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FF441A]/20 border border-[#FF441A]/45 text-[#FF441A] mb-2.5">
                          <CreditCard className="h-5 w-5" />
                        </div>
                        <p className="font-display text-sm font-extrabold tracking-wider text-white uppercase">
                          {brandName} BLACK
                        </p>
                        <p className="font-mono-metric text-[11px] text-[#B8AEA8] mt-1">
                          VIP ACCESS • ALL ZONES 24/7
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Black Lab VIP Card */}
                <div className="liquid-glass rounded-3xl p-7 border-[#FF441A]/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_20px_60px_-15px_rgba(255,68,26,0.3)] space-y-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-metric text-xs font-bold uppercase tracking-wider text-[#FF441A]">
                      {tier.name}
                    </span>
                    <Badge variant="solid" className="text-[10px]">
                      <Sparkles className="h-3 w-3" />
                      MOST COMPLETE
                    </Badge>
                  </div>

                  <div>
                    <div className="flex items-baseline gap-1.5">
                      <span className="font-mono-metric text-4xl sm:text-5xl font-bold text-white">
                        ${price}
                      </span>
                      <span className="font-mono-metric text-sm text-[#B8AEA8]">
                        / mo
                      </span>
                    </div>
                    <p className="text-sm text-[#B8AEA8] mt-2">{tier.tagline}</p>
                  </div>

                  <ul className="space-y-3 border-t border-white/10 pt-5">
                    {tier.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-sm text-white/90"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FF441A] mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    type="button"
                    size="lg"
                    className="w-full font-bold"
                    onClick={() => openTrial(tier.name)}
                  >
                    {tier.cta} »
                  </Button>
                </div>
              </div>
            );
          }

          return (
            <div
              key={tier.id}
              className="liquid-glass liquid-glass-hover rounded-3xl p-7 space-y-6"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-metric text-xs font-bold uppercase tracking-wider text-[#B8AEA8]">
                  {tier.name}
                </span>
                {billing === "annual" && (
                  <Badge variant="default" className="text-[10px]">
                    SAVE 20%
                  </Badge>
                )}
              </div>

              <div>
                <div className="flex items-baseline gap-1.5">
                  <span className="font-mono-metric text-4xl sm:text-5xl font-bold text-white">
                    ${price}
                  </span>
                  <span className="font-mono-metric text-sm text-[#B8AEA8]">
                    / mo
                  </span>
                </div>
                <p className="text-sm text-[#B8AEA8] mt-2">{tier.tagline}</p>
              </div>

              <ul className="space-y-3 border-t border-white/10 pt-5">
                {tier.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2.5 text-sm text-[#B8AEA8]"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FF441A] mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <Button
                type="button"
                variant="glass"
                size="lg"
                className="w-full"
                onClick={() => openTrial(tier.name)}
              >
                {tier.cta}
              </Button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
