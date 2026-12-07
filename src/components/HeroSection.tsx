"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Play, Plus, Star, Zap } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { SilkLink } from "@/components/SilkLink";
import { Button } from "@/components/ui/button";
import { useLabUI } from "@/components/providers/LabUIProvider";
import { HERO_CATEGORIES } from "@/data/kinetixData";

export function HeroSection() {
  const { demoTier, openTrial, openVideo } = useLabUI();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 20, mass: 0.5 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 20, mass: 0.5 });

  const parallaxX = useTransform(smoothX, [-0.5, 0.5], [-16, 16]);
  const parallaxY = useTransform(smoothY, [-0.5, 0.5], [-12, 12]);
  const glowX = useTransform(smoothX, [-0.5, 0.5], [14, -14]);
  const glowY = useTransform(smoothY, [-0.5, 0.5], [10, -10]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (demoTier === "standard") return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const row1 = HERO_CATEGORIES.slice(0, 3);
  const row2 = HERO_CATEGORIES.slice(3, 6);

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10 lg:pt-14">
      {/* Outer rounded-3xl hero card on #0D0806 with burnt-orange radial gradient behind right column */}
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative rounded-3xl border border-white/15 bg-[#120A07] shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_32px_90px_rgba(0,0,0,0.75)]"
      >
        {/* Background radial glow clipped cleanly inside card bounds */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl">
          <motion.div
            style={
              demoTier === "standard"
                ? undefined
                : { x: glowX, y: glowY }
            }
            className="absolute -right-24 -top-20 h-[620px] w-[620px] rounded-full opacity-85 blur-2xl"
          >
            <div
              className="h-full w-full rounded-full"
              style={{
                background:
                  "radial-gradient(circle at center, #C24512 0%, #7A2B0C 42%, rgba(13,8,6,0) 75%)",
              }}
            />
          </motion.div>
          <div
            className="absolute right-12 bottom-0 h-[360px] w-[420px] rounded-full opacity-50 blur-3xl"
            style={{
              background:
                "radial-gradient(circle at center, #FF441A 0%, rgba(122,43,12,0.15) 55%, transparent 80%)",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0D0806]/90 via-[#0D0806]/55 to-transparent" />
        </div>

        {/* Inner wrapper */}
        <div className="relative p-5 sm:p-8 lg:p-10">
          {/* Top Floating Liquid Glass Pill Navbar INSIDE the hero card */}
          <Navbar onOpenTrial={() => openTrial()} />

          {/* Main 2-column hero grid */}
          <div className="mt-8 sm:mt-10 lg:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-end">
            {/* Left Column */}
            <div className="lg:col-span-6 xl:col-span-6 space-y-6 pb-2 relative z-10">
              {/* 2-line bold white headline with circular white badge 'o' + dark lightning cutout */}
              <h1 className="font-display text-4xl sm:text-5xl xl:text-[58px] font-extrabold leading-[1.06] tracking-tight text-white">
                <span className="block">
                  Push Y
                  <span
                    aria-label="o"
                    className="inline-flex items-center justify-center align-baseline mx-[1px] h-[0.76em] w-[0.76em] rounded-full bg-white text-[#0D0806] shadow-[0_0_24px_rgba(255,68,26,0.4)] translate-y-[0.04em]"
                  >
                    <Zap className="h-[0.52em] w-[0.52em] fill-[#0D0806] text-[#0D0806]" />
                  </span>
                  ur
                </span>
                <span className="block">Limits with Us</span>
              </h1>

              {/* 3-line subtext */}
              <p className="text-sm sm:text-base text-[#B8AEA8] leading-relaxed max-w-md">
                From beginner to advanced, experience workouts designed to help
                you achieve peak performance and exceed your fitness goals.
              </p>

              {/* CTA Row */}
              <div className="flex flex-wrap items-center gap-5 pt-1">
                <Button
                  type="button"
                  size="lg"
                  onClick={() => openTrial()}
                  className="px-7 text-sm sm:text-base font-bold"
                >
                  Join Now <span aria-hidden="true">»</span>
                </Button>

                <button
                  type="button"
                  onClick={openVideo}
                  className="inline-flex items-center gap-3 group cursor-pointer focus:outline-none"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FF441A] text-white shadow-[0_10px_28px_-6px_rgba(255,68,26,0.75)] transition-transform duration-200 group-hover:scale-105">
                    <Play className="h-4 w-4 fill-white ml-0.5" />
                  </span>
                  <span className="text-sm sm:text-base font-semibold text-white group-hover:text-[#FF441A] transition-colors">
                    Watch Video
                  </span>
                </button>
              </div>

              {/* Social Proof Row */}
              <div className="flex flex-col gap-2 pt-2">
                <div className="flex items-center -space-x-2.5">
                  <img
                    src="/images/avatar-1.png"
                    alt="KINETIX LAB Member"
                    className="h-10 w-10 rounded-full object-cover border-2 border-[#120A07]"
                  />
                  <img
                    src="/images/avatar-2.png"
                    alt="KINETIX LAB Member"
                    className="h-10 w-10 rounded-full object-cover border-2 border-[#120A07]"
                  />
                  <img
                    src="/images/avatar-3.png"
                    alt="KINETIX LAB Member"
                    className="h-10 w-10 rounded-full object-cover border-2 border-[#120A07]"
                  />
                  <button
                    type="button"
                    onClick={() => openTrial()}
                    aria-label="Join KINETIX LAB members"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-[#160E0B] border border-white/25 text-white hover:border-[#FF441A] hover:text-[#FF441A] transition-colors cursor-pointer"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                <div className="space-y-0.5">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-4 w-4 fill-[#FF441A] text-[#FF441A]"
                      />
                    ))}
                  </div>
                  <p className="font-mono-metric text-xs text-[#B8AEA8]">
                    1.7k reviews
                  </p>
                </div>
              </div>

              {/* Bottom Category Pills (2 rows of 3 Liquid Glass outlined pills) */}
              <div className="pt-2 space-y-2.5">
                <div className="flex flex-wrap gap-2.5">
                  {row1.map((cat) => (
                    <SilkLink
                      key={cat}
                      href={`/services?category=${encodeURIComponent(cat)}`}
                      className="liquid-glass liquid-glass-hover inline-flex items-center rounded-full px-4 py-2 text-xs sm:text-sm font-medium text-white/90 hover:text-white cursor-pointer"
                    >
                      {cat}
                    </SilkLink>
                  ))}
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {row2.map((cat) => (
                    <SilkLink
                      key={cat}
                      href={`/services?category=${encodeURIComponent(cat)}`}
                      className="liquid-glass liquid-glass-hover inline-flex items-center rounded-full px-4 py-2 text-xs sm:text-sm font-medium text-white/90 hover:text-white cursor-pointer"
                    >
                      {cat}
                    </SilkLink>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Athlete visual overlapping above top edge of hero card & navbar with Framer Motion mouse-parallax */}
            <div className="lg:col-span-6 xl:col-span-6 relative flex justify-center lg:justify-end">
              <motion.div
                style={
                  demoTier === "standard"
                    ? undefined
                    : { x: parallaxX, y: parallaxY }
                }
                transition={{ ease: [0.22, 1, 0.36, 1] }}
                className="relative z-20 lg:-mt-24 xl:-mt-28 w-full max-w-[540px] flex justify-center lg:justify-end will-change-transform"
              >
                <img
                  src="/images/hero-runner.png"
                  alt="KINETIX LAB Athlete"
                  className="relative z-20 w-full h-[380px] sm:h-[460px] lg:h-[540px] object-cover object-top rounded-3xl border border-white/15 shadow-[0_28px_70px_rgba(0,0,0,0.75)] [mask-image:linear-gradient(to_bottom,black_82%,transparent_100%)]"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
