"use client";

import { useState, type FormEvent } from "react";
import { Check, CheckCircle2, Clock, ExternalLink, Loader2, MapPin, User, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useLabUI } from "@/components/providers/LabUIProvider";
import {
  DAYS_OF_WEEK,
  INTENSITY_FILTERS,
  type ClassSession,
  type DayOfWeek,
  type IntensityFilter,
} from "@/data/kinetixData";
import { cn } from "@/lib/utils";

export function TimetableSection() {
  const { timetable, addBooking, updateSessionSpots } = useLabUI();
  const [selectedDay, setSelectedDay] = useState<DayOfWeek>("Mon");
  const [intensity, setIntensity] = useState<IntensityFilter>("All");
  const [reservedIds, setReservedIds] = useState<string[]>([]);

  // Booking dialog state
  const [bookingSession, setBookingSession] = useState<ClassSession | null>(null);
  const [memberName, setMemberName] = useState("");
  const [phone, setPhone] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [bookingError, setBookingError] = useState<string | null>(null);
  const [bookingResult, setBookingResult] = useState<{
    mode: "supabase" | "demo";
    whatsappUrl?: string;
  } | null>(null);

  const filteredSessions = timetable.filter(
    (session) =>
      session.day === selectedDay &&
      (intensity === "All" || session.intensity === intensity)
  );

  const handleOpenReserve = (session: ClassSession) => {
    if (reservedIds.includes(session.id)) return;
    setBookingSession(session);
    setBookingResult(null);
    setBookingError(null);
  };

  const handleConfirmBooking = async (e: FormEvent) => {
    e.preventDefault();
    if (!bookingSession || !memberName.trim() || !phone.trim()) return;

    setSubmitting(true);
    setBookingError(null);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          class_id: bookingSession.id,
          class_name: bookingSession.name,
          member_name: memberName.trim(),
          phone: phone.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to reserve spot.");
      }
      if (data.booking) {
        addBooking(data.booking);
      }
      updateSessionSpots(bookingSession.id, -1);
      setReservedIds((prev) =>
        prev.includes(bookingSession.id) ? prev : [...prev, bookingSession.id]
      );
      setBookingResult({
        mode: data.mode === "supabase" ? "supabase" : "demo",
        whatsappUrl: data.whatsappUrl,
      });
    } catch (err) {
      setBookingError(
        err instanceof Error ? err.message : "Could not complete booking."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="timetable"
      className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20 sm:pt-28"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
        <div>
          <p className="font-mono-metric text-xs uppercase tracking-widest text-[#FF441A] mb-2">
            LIVE CLASS SCHEDULE
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Filterable Class Timetable
          </h2>
        </div>

        {/* Controls: Day Selector Tabs + Intensity Filter Pills */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <div className="liquid-glass inline-flex flex-wrap items-center gap-1 rounded-full p-1">
            {DAYS_OF_WEEK.map((day) => {
              const active = day === selectedDay;
              return (
                <button
                  key={day}
                  type="button"
                  onClick={() => setSelectedDay(day)}
                  className={cn(
                    "rounded-full px-3.5 py-1.5 font-mono-metric text-xs font-semibold transition-all cursor-pointer",
                    active
                      ? "bg-[#FF441A] text-white shadow-[0_6px_18px_-4px_rgba(255,68,26,0.65)]"
                      : "text-[#B8AEA8] hover:text-white"
                  )}
                >
                  {day}
                </button>
              );
            })}
          </div>

          <div className="liquid-glass inline-flex flex-wrap items-center gap-1 rounded-full p-1">
            {INTENSITY_FILTERS.map((filter) => {
              const active = filter === intensity;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setIntensity(filter)}
                  className={cn(
                    "rounded-full px-3.5 py-1.5 text-xs font-medium transition-all cursor-pointer",
                    active
                      ? "bg-white/15 text-white border border-white/20"
                      : "text-[#B8AEA8] hover:text-white"
                  )}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Schedule Rows */}
      <div className="space-y-3">
        {filteredSessions.length === 0 ? (
          <div className="liquid-glass rounded-2xl p-8 text-center text-sm text-[#B8AEA8]">
            No <span className="text-white font-semibold">{intensity}</span> sessions scheduled for{" "}
            <span className="text-white font-semibold">{selectedDay}</span>. Try selecting All intensities.
          </div>
        ) : (
          filteredSessions.map((session) => {
            const isReserved = reservedIds.includes(session.id);
            const spots = session.spotsLeft;

            return (
              <div
                key={session.id}
                className="liquid-glass liquid-glass-hover rounded-2xl px-5 py-4 sm:px-6 sm:py-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-7">
                  <div className="font-mono-metric text-lg sm:text-xl font-bold text-[#FF441A] w-16 shrink-0">
                    {session.time}
                  </div>
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="font-display text-base sm:text-lg font-bold text-white">
                        {session.name}
                      </h3>
                      <Badge variant="muted" className="text-[11px]">
                        {session.intensity}
                      </Badge>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-[#B8AEA8]">
                      <span className="inline-flex items-center gap-1.5">
                        <User className="h-3.5 w-3.5 text-[#FF441A]" />
                        {session.coach}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono-metric">
                        <Clock className="h-3.5 w-3.5 text-[#FF441A]" />
                        {session.duration}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-[#FF441A]" />
                        {session.zone}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-3 pt-2 md:pt-0 border-t md:border-t-0 border-white/10">
                  <span className="inline-flex items-center rounded-full bg-[#FF441A]/15 border border-[#FF441A]/40 px-3 py-1 font-mono-metric text-xs font-semibold text-[#FF441A]">
                    {spots} SPOTS LEFT
                  </span>
                  <Button
                    type="button"
                    size="sm"
                    variant={isReserved ? "glass" : "default"}
                    onClick={() => handleOpenReserve(session)}
                    className={cn(
                      "min-w-[112px]",
                      isReserved && "border-[#FF441A]/50 text-[#FF441A]"
                    )}
                  >
                    {isReserved ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        Reserved
                      </>
                    ) : (
                      "Reserve"
                    )}
                  </Button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Class Spot Reservation Modal (wires to /api/bookings) */}
      <Dialog
        open={Boolean(bookingSession)}
        onOpenChange={(open) => {
          if (!open) setBookingSession(null);
        }}
      >
        <DialogContent className="liquid-glass">
          {bookingSession && !bookingResult && (
            <>
              <DialogHeader>
                <div className="inline-flex w-fit items-center gap-2 rounded-full bg-[#FF441A]/15 border border-[#FF441A]/35 px-3 py-1 text-xs font-mono-metric text-[#FF441A]">
                  <Zap className="h-3.5 w-3.5 fill-[#FF441A]" />
                  {bookingSession.day} • {bookingSession.time} • {bookingSession.zone}
                </div>
                <DialogTitle className="pt-2">
                  Reserve: {bookingSession.name}
                </DialogTitle>
                <DialogDescription>
                  Lock in 1 of {bookingSession.spotsLeft} remaining spots with {bookingSession.coach}.
                </DialogDescription>
              </DialogHeader>

              <form onSubmit={handleConfirmBooking} className="mt-5 space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-mono-metric uppercase tracking-wider text-[#B8AEA8]">
                    Member Name
                  </label>
                  <Input
                    required
                    placeholder="Jordan Keller"
                    value={memberName}
                    onChange={(e) => setMemberName(e.target.value)}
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

                {bookingError && (
                  <p className="text-xs font-mono-metric text-[#FF441A]">
                    {bookingError}
                  </p>
                )}

                <Button
                  type="submit"
                  disabled={submitting}
                  className="w-full"
                  size="lg"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Confirming Spot...
                    </>
                  ) : (
                    "Confirm Spot Reservation »"
                  )}
                </Button>
              </form>
            </>
          )}

          {bookingSession && bookingResult && (
            <div className="py-5 text-center space-y-4">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#FF441A]/20 border border-[#FF441A]/50 text-[#FF441A]">
                <CheckCircle2 className="h-7 w-7" />
              </div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.06] border border-white/15 px-3 py-1 font-mono-metric text-[11px] text-[#B8AEA8]">
                {bookingResult.mode === "supabase"
                  ? "CONFIRMED IN SUPABASE POSTGRESQL"
                  : "DEMO MODE • SPOT RESERVED"}
              </div>
              <h3 className="font-display text-xl font-bold text-white">
                Spot Locked for {bookingSession.name}
              </h3>
              <p className="text-sm text-[#B8AEA8]">
                {memberName} • {bookingSession.day} at {bookingSession.time}
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                {bookingResult.whatsappUrl && (
                  <a
                    href={bookingResult.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FF441A] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#ff5a36] transition-colors"
                  >
                    Send to WhatsApp
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
                <Button
                  type="button"
                  variant="glass"
                  size="sm"
                  onClick={() => setBookingSession(null)}
                >
                  Close
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
