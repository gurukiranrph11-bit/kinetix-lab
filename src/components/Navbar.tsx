"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, QrCode, Shield, X, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SilkLink } from "@/components/SilkLink";
import { useLabUI } from "@/components/providers/LabUIProvider";
import { getActiveSession, type KinetixSession } from "@/lib/auth";
import { cn } from "@/lib/utils";

interface NavbarProps {
  onOpenTrial?: () => void;
  className?: string;
}

const NAV_LINKS = [
  { label: "About Us", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Project", to: "/project" },
  { label: "FAQ", to: "/faq" },
];

export function Navbar({ onOpenTrial, className }: NavbarProps) {
  const pathname = usePathname();
  const { openTrial, brandName } = useLabUI();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [session, setSession] = useState<KinetixSession | null>(null);

  useEffect(() => {
    let active = true;
    getActiveSession().then((s) => {
      if (active) setSession(s);
    });
    return () => {
      active = false;
    };
  }, [pathname]);

  const handleTrial = () => {
    if (onOpenTrial) {
      onOpenTrial();
    } else {
      openTrial();
    }
  };

  return (
    <header className={cn("relative z-30 w-full", className)}>
      <nav
        aria-label="Primary Navigation"
        className="liquid-glass flex items-center justify-between rounded-full px-4 py-2.5 sm:px-6 sm:py-3"
      >
        {/* Left: Brand Wordmark + Center-left links */}
        <div className="flex items-center gap-8 lg:gap-10">
          <SilkLink
            href="/"
            className="flex items-center gap-2.5 group focus:outline-none"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FF441A]/15 border border-[#FF441A]/40 transition-transform duration-200 group-hover:scale-105">
              <Zap className="h-4 w-4 fill-[#FF441A] text-[#FF441A]" />
            </span>
            <span className="font-display text-base sm:text-lg font-extrabold tracking-tight text-white">
              {brandName}
            </span>
          </SilkLink>

          <div className="hidden md:flex items-center gap-6 lg:gap-7">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.to;
              return (
                <SilkLink
                  key={link.to}
                  href={link.to}
                  className={cn(
                    "text-sm font-medium transition-colors duration-200",
                    active
                      ? "text-[#FF441A]"
                      : "text-[#B8AEA8] hover:text-white"
                  )}
                >
                  {link.label}
                </SilkLink>
              );
            })}
          </div>
        </div>

        {/* Right: Subtle Outlined Login / Session Pill + Free Trial Pill CTA + Mobile toggle */}
        <div className="flex items-center gap-2">
          {session ? (
            <SilkLink
              href={session.role === "admin" ? "/admin" : "/member"}
              className="hidden sm:inline-flex items-center justify-center gap-1.5 rounded-full border border-[#FF441A]/45 bg-[#FF441A]/10 px-3.5 h-9 sm:h-10 text-xs sm:text-sm font-medium text-white hover:bg-[#FF441A]/20 transition-all"
            >
              {session.role === "admin" ? (
                <>
                  <Shield className="h-3.5 w-3.5 text-[#FF441A]" />
                  Admin
                </>
              ) : (
                <>
                  <QrCode className="h-3.5 w-3.5 text-[#FF441A]" />
                  Member Pass
                </>
              )}
            </SilkLink>
          ) : (
            <SilkLink
              href="/login"
              className="hidden sm:inline-flex items-center justify-center rounded-full border border-white/15 bg-white/[0.04] px-3.5 h-9 sm:h-10 text-xs sm:text-sm font-medium text-white/85 hover:text-white hover:border-white/30 hover:bg-white/[0.08] transition-all"
            >
              Login
            </SilkLink>
          )}

          <Button
            type="button"
            onClick={handleTrial}
            size="sm"
            className="h-9 sm:h-10 px-4 sm:px-5 text-xs sm:text-sm font-semibold"
          >
            Free Trial
          </Button>

          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden flex h-9 w-9 items-center justify-center rounded-full bg-white/[0.06] border border-white/15 text-white hover:bg-white/[0.12] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Drawer */}
      {mobileOpen && (
        <div className="md:hidden mt-3 rounded-2xl liquid-glass p-4 space-y-2">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.to;
            return (
              <SilkLink
                key={link.to}
                href={link.to}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "block rounded-xl px-4 py-2.5 text-sm font-medium transition-colors",
                  active
                    ? "bg-[#FF441A]/15 text-[#FF441A]"
                    : "text-[#B8AEA8] hover:bg-white/[0.06] hover:text-white"
                )}
              >
                {link.label}
              </SilkLink>
            );
          })}
          <SilkLink
            href={session ? (session.role === "admin" ? "/admin" : "/member") : "/login"}
            onClick={() => setMobileOpen(false)}
            className="block rounded-xl px-4 py-2.5 text-sm font-medium text-[#FF441A] hover:bg-white/[0.06] transition-colors"
          >
            {session
              ? session.role === "admin"
                ? "Admin Dashboard"
                : "Member QR Pass"
              : "Owner / Member Login"}
          </SilkLink>
        </div>
      )}
    </header>
  );
}
