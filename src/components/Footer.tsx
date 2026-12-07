"use client";

import { Instagram, Youtube, Twitter, Zap, Clock, MapPin } from "lucide-react";
import { SilkLink } from "@/components/SilkLink";
import { useLabUI } from "@/components/providers/LabUIProvider";

export function Footer() {
  const { brandName } = useLabUI();

  return (
    <footer className="border-t border-white/10 bg-[#0D0806]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 items-start">
          {/* Brand + Hours */}
          <div className="md:col-span-5 space-y-4">
            <SilkLink href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FF441A]/15 border border-[#FF441A]/40">
                <Zap className="h-4 w-4 fill-[#FF441A] text-[#FF441A]" />
              </span>
              <span className="font-display text-lg font-extrabold tracking-tight text-white">
                {brandName}
              </span>
            </SilkLink>
            <p className="text-sm text-[#B8AEA8] max-w-sm leading-relaxed">
              18,000 sq ft of calibrated strength systems, metabolic conditioning decks,
              25m Olympic aquatics, and contrast thermal recovery.
            </p>
            <div className="flex flex-wrap items-center gap-4 text-xs text-[#B8AEA8] font-mono-metric">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-[#FF441A]" />
                MON–SUN 05:00 – 23:00
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#FF441A]" />
                740 OBSIDIAN WAY
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-4 grid grid-cols-2 gap-4 text-sm">
            <div className="space-y-2.5">
              <p className="font-mono-metric text-xs uppercase tracking-wider text-white/60">
                Explore
              </p>
              <ul className="space-y-2 text-[#B8AEA8]">
                <li>
                  <SilkLink href="/about" className="hover:text-white transition-colors">
                    About Us
                  </SilkLink>
                </li>
                <li>
                  <SilkLink href="/services" className="hover:text-white transition-colors">
                    Services
                  </SilkLink>
                </li>
                <li>
                  <SilkLink href="/project" className="hover:text-white transition-colors">
                    Project
                  </SilkLink>
                </li>
                <li>
                  <SilkLink href="/faq" className="hover:text-white transition-colors">
                    FAQ
                  </SilkLink>
                </li>
              </ul>
            </div>
            <div className="space-y-2.5">
              <p className="font-mono-metric text-xs uppercase tracking-wider text-white/60">
                Lab Zones
              </p>
              <ul className="space-y-2 text-[#B8AEA8]">
                <li>
                  <SilkLink href="/#muscle-matcher" className="hover:text-white transition-colors">
                    3D Muscle Matcher
                  </SilkLink>
                </li>
                <li>
                  <SilkLink href="/#floor-tour" className="hover:text-white transition-colors">
                    Virtual Floor Tour
                  </SilkLink>
                </li>
                <li>
                  <SilkLink href="/#timetable" className="hover:text-white transition-colors">
                    Class Timetable
                  </SilkLink>
                </li>
                <li>
                  <SilkLink href="/#membership" className="hover:text-white transition-colors">
                    Memberships
                  </SilkLink>
                </li>
                <li>
                  <SilkLink href="/login" className="hover:text-[#FF441A] text-white/80 transition-colors">
                    Admin / Member Login
                  </SilkLink>
                </li>
              </ul>
            </div>
          </div>

          {/* Socials */}
          <div className="md:col-span-3 flex flex-col md:items-end gap-4">
            <p className="font-mono-metric text-xs uppercase tracking-wider text-white/60">
              Connect
            </p>
            <div className="flex items-center gap-3">
              <a
                href="#instagram"
                aria-label="Instagram"
                onClick={(e) => e.preventDefault()}
                className="liquid-glass liquid-glass-hover flex h-10 w-10 items-center justify-center rounded-full text-[#B8AEA8] hover:text-white"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="#youtube"
                aria-label="YouTube"
                onClick={(e) => e.preventDefault()}
                className="liquid-glass liquid-glass-hover flex h-10 w-10 items-center justify-center rounded-full text-[#B8AEA8] hover:text-white"
              >
                <Youtube className="h-4 w-4" />
              </a>
              <a
                href="#x"
                aria-label="X / Twitter"
                onClick={(e) => e.preventDefault()}
                className="liquid-glass liquid-glass-hover flex h-10 w-10 items-center justify-center rounded-full text-[#B8AEA8] hover:text-white"
              >
                <Twitter className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#B8AEA8]/80">
          <p>© 2026 {brandName} Performance Athletics. All rights reserved.</p>
          <p className="font-mono-metric">ENGINEERED FOR PEAK OUTPUT</p>
        </div>
      </div>
    </footer>
  );
}
