"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { CalendarDays, LogOut, QrCode, ShieldCheck, Sparkles } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { Navbar } from "@/components/Navbar";
import { SilkLink } from "@/components/SilkLink";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useLabUI } from "@/components/providers/LabUIProvider";
import { getActiveSession, signOutAll, type KinetixSession } from "@/lib/auth";

export default function MemberPage() {
  const router = useRouter();
  const { brandName, bookings } = useLabUI();
  const [session, setSession] = useState<KinetixSession | null>(null);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    let active = true;
    getActiveSession().then((sess) => {
      if (!active) return;
      if (!sess) {
        router.replace("/login");
        return;
      }
      setSession(sess);
      setChecking(false);
    });
    return () => {
      active = false;
    };
  }, [router]);

  const handleSignOut = async () => {
    await signOutAll();
    router.replace("/login");
  };

  if (checking || !session) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#0D0806] text-white p-6">
        <div className="h-10 w-10 rounded-full border-2 border-[#FF441A]/30 border-t-[#FF441A] animate-spin mb-4" />
        <p className="font-mono-metric text-xs uppercase tracking-widest text-[#B8AEA8]">
          Loading Member Pass...
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10 pb-24 space-y-12">
      <Navbar />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Digital QR Member Pass */}
        <div className="lg:col-span-5 liquid-glass rounded-3xl p-7 space-y-6 border-[#FF441A]/45 shadow-[0_24px_70px_rgba(0,0,0,0.75)]">
          <div className="flex items-center justify-between gap-2">
            <Badge variant="solid">
              <Sparkles className="h-3 w-3" />
              ACTIVE MEMBER PASS
            </Badge>
            <QrCode className="h-5 w-5 text-[#FF441A]" />
          </div>

          <div className="rounded-2xl bg-[#160E0B] border border-white/15 p-6 flex flex-col items-center text-center space-y-4">
            <div className="rounded-2xl bg-white p-4 shadow-[0_0_36px_rgba(255,68,26,0.28)]">
              <QRCodeSVG
                value={`KINETIX-MEMBER::${brandName}::${session.email}::ACTIVE`}
                size={168}
                bgColor="#FFFFFF"
                fgColor="#0D0806"
                level="M"
              />
            </div>

            <div>
              <p className="font-display text-lg font-extrabold text-white uppercase tracking-wider">
                {brandName} BLACK
              </p>
              <p className="font-mono-metric text-xs text-[#FF441A] mt-0.5">
                {session.name} • {session.email}
              </p>
              <p className="font-mono-metric text-[11px] text-[#B8AEA8] mt-1">
                PASS ID: KL-MEM-2026 • SCAN AT TURNSTILE
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 pt-1">
            <span className="inline-flex items-center gap-1.5 font-mono-metric text-xs text-emerald-400">
              <ShieldCheck className="h-4 w-4" />
              ALL ZONES UNLOCKED
            </span>
            <Button
              type="button"
              variant="glass"
              size="sm"
              onClick={handleSignOut}
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </Button>
          </div>
        </div>

        {/* Right: Member Upcoming Sessions */}
        <div className="lg:col-span-7 liquid-glass rounded-3xl p-7 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="font-mono-metric text-xs uppercase tracking-widest text-[#FF441A]">
                YOUR SCHEDULE
              </p>
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-white mt-1">
                Reserved Lab Sessions
              </h1>
            </div>
            <SilkLink
              href="/#timetable"
              className="inline-flex items-center gap-2 rounded-full bg-[#FF441A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#ff5a36] transition-colors"
            >
              <CalendarDays className="h-3.5 w-3.5" />
              Book Another Class
            </SilkLink>
          </div>

          <div className="space-y-3">
            {bookings.map((bk) => (
              <div
                key={bk.id}
                className="rounded-2xl bg-[#160E0B]/85 border border-white/10 px-5 py-4 flex items-center justify-between gap-4"
              >
                <div>
                  <p className="font-display text-base font-bold text-white">
                    {bk.class_name || bk.class_id}
                  </p>
                  <p className="font-mono-metric text-xs text-[#B8AEA8] mt-0.5">
                    {bk.member_name} • {bk.phone}
                  </p>
                </div>
                <Badge variant="default">CONFIRMED</Badge>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
