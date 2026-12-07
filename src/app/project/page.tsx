"use client";

import { ArrowRight, Star, TrendingUp } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useLabUI } from "@/components/providers/LabUIProvider";
import { REVIEW_HIGHLIGHTS, TRANSFORMATIONS } from "@/data/kinetixData";

export default function ProjectPage() {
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

        <div className="relative z-10 mt-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-4">
            <Badge variant="default">PROVEN TELEMETRY • 1.7K+ REVIEWS</Badge>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
              Project Transformations &amp; Benchmarks
            </h1>
            <p className="text-base sm:text-lg text-[#B8AEA8] leading-relaxed">
              Real member transformations tracked by InBody composition scans, force-plate testing, and VO2 conditioning metrics.
            </p>
          </div>
          <div className="liquid-glass rounded-2xl px-6 py-4 flex items-center gap-4 shrink-0">
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-[#FF441A] text-[#FF441A]" />
              ))}
            </div>
            <div>
              <p className="font-mono-metric text-lg font-bold text-white">4.9 / 5.0</p>
              <p className="font-mono-metric text-xs text-[#B8AEA8]">1,740+ VERIFIED REVIEWS</p>
            </div>
          </div>
        </div>
      </div>

      <section className="space-y-8">
        <div>
          <p className="font-mono-metric text-xs uppercase tracking-widest text-[#FF441A] mb-2">
            BEFORE &amp; AFTER CASE STUDIES
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Verified Performance Benchmarks
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {TRANSFORMATIONS.map((item) => {
            const beforeEntries = Object.entries(item.before);
            const afterEntries = Object.entries(item.after);

            return (
              <div
                key={item.id}
                className="liquid-glass rounded-3xl p-7 flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-xl font-bold text-white">
                      {item.member}
                    </span>
                    <Badge variant="default">{item.duration}</Badge>
                  </div>
                  <p className="font-mono-metric text-xs text-[#FF441A]">
                    {item.program}
                  </p>
                  <p className="text-sm text-[#B8AEA8] leading-relaxed">
                    {item.summary}
                  </p>

                  <div className="rounded-2xl bg-[#160E0B]/85 border border-white/10 p-4 space-y-2.5">
                    <div className="grid grid-cols-3 text-[11px] font-mono-metric uppercase text-[#B8AEA8] border-b border-white/10 pb-2">
                      <span>Metric</span>
                      <span>Before</span>
                      <span className="text-[#FF441A] text-right">After</span>
                    </div>
                    {beforeEntries.map(([key, val], idx) => (
                      <div
                        key={key}
                        className="grid grid-cols-3 items-center text-xs font-mono-metric"
                      >
                        <span className="uppercase text-[#B8AEA8]">{key}</span>
                        <span className="text-white/75">{val}</span>
                        <span className="text-white font-bold text-right inline-flex items-center justify-end gap-1">
                          <TrendingUp className="h-3 w-3 text-[#FF441A]" />
                          {afterEntries[idx]?.[1]}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <blockquote className="border-l-2 border-[#FF441A] pl-4 text-xs sm:text-sm italic text-white/85">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>
            );
          })}
        </div>
      </section>

      <section className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="font-mono-metric text-xs uppercase tracking-widest text-[#FF441A] mb-2">
              COMMUNITY FEEDBACK
            </p>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-white">
              1.7k+ Member Highlights
            </h2>
          </div>
          <Button type="button" onClick={() => openTrial()}>
            Start Your 12-Week Block <ArrowRight className="h-4 w-4" />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {REVIEW_HIGHLIGHTS.map((rev) => (
            <div key={rev.author} className="liquid-glass rounded-3xl p-6 space-y-4">
              <div className="flex items-center gap-1">
                {Array.from({ length: rev.rating }).map((_, idx) => (
                  <Star key={idx} className="h-4 w-4 fill-[#FF441A] text-[#FF441A]" />
                ))}
              </div>
              <p className="text-sm text-white/90 leading-relaxed">
                &ldquo;{rev.text}&rdquo;
              </p>
              <div className="pt-2 border-t border-white/10">
                <p className="font-display text-sm font-bold text-white">{rev.author}</p>
                <p className="font-mono-metric text-xs text-[#B8AEA8]">{rev.tag}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
