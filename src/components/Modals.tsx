"use client";

import { useEffect, useState, type FormEvent } from "react";
import { CheckCircle2, ExternalLink, Loader2, Play, Sparkles, Zap } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { useLabUI } from "@/components/providers/LabUIProvider";

interface FreeTrialModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultPlan?: string;
}

const GOAL_OPTIONS = [
  "Strength & Conditioning",
  "Fat Loss & Recomposition",
  "Athletic Speed & Power",
  "Swimming & Recovery",
  "Personal Training",
  "Strength",
  "Group Classes",
  "Swimming",
  "Cardio Equipment",
  "Functional Workouts",
  "Starter",
  "Pro Performance",
  "Black Lab VIP",
];

export function FreeTrialModal({
  open,
  onOpenChange,
  defaultPlan = "Strength & Conditioning",
}: FreeTrialModalProps) {
  const { addLead } = useLabUI();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [goal, setGoal] = useState(defaultPlan);
  const [preferredTime, setPreferredTime] = useState("Morning (06:00 – 10:00)");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedMode, setSubmittedMode] = useState<"supabase" | "demo" | null>(null);
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);

  useEffect(() => {
    if (open && defaultPlan) {
      setGoal(defaultPlan);
    }
  }, [open, defaultPlan]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitting(true);
    setErrorMsg(null);

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          goal,
          preferred_time: preferredTime,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to reserve pass.");
      }
      if (data.lead) {
        addLead({
          ...data.lead,
          status: data.lead.status || "New",
        });
      }
      setSubmittedMode(data.mode === "supabase" ? "supabase" : "demo");
      setWhatsappUrl(data.whatsappUrl || null);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Could not submit request."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleClose = (nextOpen: boolean) => {
    onOpenChange(nextOpen);
    if (!nextOpen) {
      setTimeout(() => {
        setSubmittedMode(null);
        setErrorMsg(null);
      }, 200);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="liquid-glass">
        {!submittedMode ? (
          <>
            <DialogHeader>
              <div className="inline-flex w-fit items-center gap-2 rounded-full bg-[#FF441A]/15 border border-[#FF441A]/35 px-3 py-1 text-xs font-mono-metric text-[#FF441A]">
                <Zap className="h-3.5 w-3.5 fill-[#FF441A]" />
                COMPLIMENTARY LAB PASS
              </div>
              <DialogTitle className="pt-2">Book Your Free Trial</DialogTitle>
              <DialogDescription>
                Experience our powerlifting turf, metabolic deck, Olympic pool, and sauna suite with a guided onboarding session.
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-mono-metric uppercase tracking-wider text-[#B8AEA8]">
                  Full Name
                </label>
                <Input
                  required
                  placeholder="Alex Mercer"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono-metric uppercase tracking-wider text-[#B8AEA8]">
                  Phone Number
                </label>
                <Input
                  required
                  type="tel"
                  placeholder="+1 (555) 234-8910"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-mono-metric uppercase tracking-wider text-[#B8AEA8]">
                    Primary Goal
                  </label>
                  <Select value={goal} onChange={(e) => setGoal(e.target.value)}>
                    {GOAL_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </Select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-mono-metric uppercase tracking-wider text-[#B8AEA8]">
                    Preferred Time
                  </label>
                  <Select
                    value={preferredTime}
                    onChange={(e) => setPreferredTime(e.target.value)}
                  >
                    <option value="Morning (06:00 – 10:00)">Morning (06:00 – 10:00)</option>
                    <option value="Midday (11:00 – 15:00)">Midday (11:00 – 15:00)</option>
                    <option value="Evening (16:30 – 21:30)">Evening (16:30 – 21:30)</option>
                  </Select>
                </div>
              </div>

              {errorMsg && (
                <p className="text-xs font-mono-metric text-[#FF441A]">
                  {errorMsg}
                </p>
              )}

              <Button
                type="submit"
                disabled={submitting}
                className="w-full mt-2"
                size="lg"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Reserving Pass...
                  </>
                ) : (
                  "Confirm Free Trial Pass »"
                )}
              </Button>
            </form>
          </>
        ) : (
          <div className="py-6 text-center space-y-4">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#FF441A]/20 border border-[#FF441A]/50 text-[#FF441A]">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.06] border border-white/15 px-3 py-1 font-mono-metric text-[11px] text-[#B8AEA8]">
              {submittedMode === "supabase"
                ? "SAVED TO SUPABASE POSTGRESQL"
                : "DEMO MODE • INSTANT PASS READY"}
            </div>
            <h3 className="font-display text-2xl font-bold text-white">
              Lab Pass Reserved, {name}
            </h3>
            <p className="text-sm text-[#B8AEA8] max-w-sm mx-auto">
              Pass registered for{" "}
              <span className="text-white font-mono-metric">{phone}</span> ({preferredTime} • {goal}).
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FF441A] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#ff5a36] transition-colors"
                >
                  Open WhatsApp Concierge
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
              <Button
                type="button"
                variant="glass"
                size="sm"
                onClick={() => handleClose(false)}
              >
                Done
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

interface WatchVideoModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onBookTrial: () => void;
}

export function WatchVideoModal({
  open,
  onOpenChange,
  onBookTrial,
}: WatchVideoModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl liquid-glass">
        <DialogHeader>
          <div className="inline-flex w-fit items-center gap-2 rounded-full bg-white/[0.06] border border-white/15 px-3 py-1 text-xs font-mono-metric text-[#FF441A]">
            <Sparkles className="h-3.5 w-3.5" />
            INSIDE KINETIX LAB • 01:48
          </div>
          <DialogTitle className="pt-1">Peak Performance Tour</DialogTitle>
          <DialogDescription>
            Inside our 18,000 sq ft strength turf, Olympic pool, and thermal recovery lab.
          </DialogDescription>
        </DialogHeader>

        <div className="mt-4 relative overflow-hidden rounded-2xl border border-white/15 bg-[#0D0806] aspect-video group">
          <img
            src="/images/hero-runner.png"
            alt="KINETIX LAB Facility Film Preview"
            className="h-full w-full object-cover opacity-65 transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D0806] via-[#0D0806]/30 to-transparent" />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#FF441A] text-white shadow-[0_0_40px_rgba(255,68,26,0.75)]">
              <Play className="h-7 w-7 fill-white ml-0.5" />
            </div>
            <p className="mt-4 font-display text-lg font-bold text-white">
              KINETIX LAB — Strength, Conditioning &amp; Recovery Film
            </p>
            <p className="mt-1 font-mono-metric text-xs text-[#B8AEA8]">
              4K LAB REEL • FORCE-PLATE TELEMETRY • 90°C SAUNA &amp; 4°C PLUNGE
            </p>
          </div>
        </div>

        <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-[#B8AEA8] font-mono-metric">
            READY TO TEST THE FLOOR IN PERSON?
          </p>
          <Button
            type="button"
            onClick={() => {
              onOpenChange(false);
              onBookTrial();
            }}
          >
            Claim Free Trial Pass »
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
