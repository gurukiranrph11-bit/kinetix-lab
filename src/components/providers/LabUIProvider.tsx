"use client";

import {
  createContext,
  Suspense,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ChevronDown, SlidersHorizontal, X } from "lucide-react";
import { Footer } from "@/components/Footer";
import { FreeTrialModal, WatchVideoModal } from "@/components/Modals";
import { CLASS_TIMETABLE, type ClassSession } from "@/data/kinetixData";
import {
  SEED_CLASS_BOOKINGS,
  SEED_TRIAL_LEADS,
  type ClassBooking,
  type LeadStatus,
  type TrialLead,
} from "@/lib/demoStore";
import { cn } from "@/lib/utils";

export type DemoTier = "standard" | "premium" | "3d";

interface LabUIContextValue {
  demoTier: DemoTier;
  setDemoTier: (tier: DemoTier) => void;
  brandName: string;
  setCustomBrand: (name: string) => void;
  openTrial: (goal?: string) => void;
  openVideo: () => void;
  leads: TrialLead[];
  addLead: (lead: TrialLead) => void;
  updateLeadStatus: (id: string, status: LeadStatus) => Promise<void>;
  bookings: ClassBooking[];
  addBooking: (booking: ClassBooking) => void;
  timetable: ClassSession[];
  addTimetableSession: (session: ClassSession) => void;
  updateSessionSpots: (id: string, delta: number) => void;
}

const LabUIContext = createContext<LabUIContextValue | null>(null);

export function useLabUI(): LabUIContextValue {
  const ctx = useContext(LabUIContext);
  if (!ctx) {
    throw new Error("useLabUI must be used inside LabUIProvider");
  }
  return ctx;
}

const TIER_OPTIONS: { id: DemoTier; label: string }[] = [
  { id: "standard", label: "Standard" },
  { id: "premium", label: "Premium" },
  { id: "3d", label: "3D" },
];

const LEADS_STORAGE_KEY = "kinetix_demo_leads_v1";
const BOOKINGS_STORAGE_KEY = "kinetix_demo_bookings_v1";
const TIMETABLE_STORAGE_KEY = "kinetix_demo_timetable_v1";

function SalesDemoBar({
  demoTier,
  setDemoTier,
  customBrand,
  setCustomBrand,
}: {
  demoTier: DemoTier;
  setDemoTier: (tier: DemoTier) => void;
  customBrand: string;
  setCustomBrand: (name: string) => void;
}) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const param = searchParams.get("tier");
    if (param === "standard" || param === "premium" || param === "3d") {
      setDemoTier(param);
    }
    const clientParam = searchParams.get("client");
    if (clientParam !== null) {
      setCustomBrand(clientParam);
    }
  }, [searchParams, setDemoTier, setCustomBrand]);

  const handleSwitch = (tier: DemoTier) => {
    setDemoTier(tier);
    const params = new URLSearchParams(searchParams.toString());
    params.set("tier", tier);
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  return (
    <div
      aria-label="Live Client Pitch Demo Switcher"
      className="fixed bottom-4 left-4 z-50 flex flex-col items-start gap-2"
    >
      {expanded ? (
        <div className="liquid-glass w-[272px] rounded-2xl p-3.5 shadow-[0_20px_50px_rgba(0,0,0,0.75)] space-y-3">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-mono-metric text-[10px] uppercase tracking-wider text-[#FF441A]">
              <SlidersHorizontal className="h-3 w-3" />
              Live Client Pitch
            </span>
            <button
              type="button"
              aria-label="Collapse demo bar"
              onClick={() => setExpanded(false)}
              className="flex h-6 w-6 items-center justify-center rounded-full bg-white/[0.06] border border-white/15 text-[#B8AEA8] hover:text-white cursor-pointer"
            >
              <X className="h-3 w-3" />
            </button>
          </div>

          <div className="space-y-1">
            <p className="font-mono-metric text-[10px] uppercase tracking-wider text-[#B8AEA8]">
              Experience Tier
            </p>
            <div className="grid grid-cols-3 gap-1 rounded-full bg-[#0D0806]/70 border border-white/10 p-1 font-mono-metric text-[11px]">
              {TIER_OPTIONS.map((opt) => {
                const active = demoTier === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleSwitch(opt.id)}
                    className={cn(
                      "rounded-full py-1 transition-all cursor-pointer",
                      active
                        ? "bg-[#FF441A] text-white font-semibold shadow-[0_0_12px_rgba(255,68,26,0.55)]"
                        : "text-[#B8AEA8] hover:text-white"
                    )}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <label
                htmlFor="preview-client-name"
                className="font-mono-metric text-[10px] uppercase tracking-wider text-[#B8AEA8]"
              >
                Preview Client Name
              </label>
              {customBrand && (
                <button
                  type="button"
                  onClick={() => setCustomBrand("")}
                  className="font-mono-metric text-[10px] text-[#FF441A] hover:underline cursor-pointer"
                >
                  Reset
                </button>
              )}
            </div>
            <input
              id="preview-client-name"
              type="text"
              placeholder="e.g. IronPulse Gym"
              value={customBrand}
              maxLength={28}
              onChange={(e) => setCustomBrand(e.target.value)}
              className="h-9 w-full rounded-xl bg-[#0D0806]/85 border border-white/15 px-3 text-xs text-white placeholder:text-[#B8AEA8]/50 focus:outline-none focus:border-[#FF441A]"
            />
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setExpanded(true)}
          className="liquid-glass liquid-glass-hover inline-flex items-center gap-2 rounded-full px-3.5 py-2 font-mono-metric text-[11px] text-white shadow-[0_12px_30px_rgba(0,0,0,0.6)] cursor-pointer"
        >
          <span className="h-2 w-2 rounded-full bg-[#FF441A]" />
          <span className="text-[#B8AEA8]">DEMO</span>
          <span className="font-semibold uppercase text-white">{demoTier}</span>
          {customBrand.trim() && (
            <span className="max-w-[90px] truncate text-[#FF441A]">
              • {customBrand.trim()}
            </span>
          )}
          <ChevronDown className="h-3.5 w-3.5 rotate-180 text-[#B8AEA8]" />
        </button>
      )}
    </div>
  );
}

export function LabUIProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [demoTier, setDemoTier] = useState<DemoTier>("3d");
  const [customBrand, setCustomBrand] = useState("");
  const [trialOpen, setTrialOpen] = useState(false);
  const [trialGoal, setTrialGoal] = useState("Strength & Conditioning");
  const [videoOpen, setVideoOpen] = useState(false);

  const [leads, setLeads] = useState<TrialLead[]>(SEED_TRIAL_LEADS);
  const [bookings, setBookings] = useState<ClassBooking[]>(SEED_CLASS_BOOKINGS);
  const [timetable, setTimetable] = useState<ClassSession[]>(CLASS_TIMETABLE);

  // Hydrate localStorage + sync with API (/api/leads, /api/bookings)
  useEffect(() => {
    try {
      const savedLeads = localStorage.getItem(LEADS_STORAGE_KEY);
      if (savedLeads) setLeads(JSON.parse(savedLeads) as TrialLead[]);

      const savedBookings = localStorage.getItem(BOOKINGS_STORAGE_KEY);
      if (savedBookings) setBookings(JSON.parse(savedBookings) as ClassBooking[]);

      const savedTimetable = localStorage.getItem(TIMETABLE_STORAGE_KEY);
      if (savedTimetable) setTimetable(JSON.parse(savedTimetable) as ClassSession[]);
    } catch {
      // Ignore storage errors
    }

    fetch("/api/leads")
      .then((r) => r.json())
      .then((data) => {
        if (data?.mode === "supabase" && Array.isArray(data.leads)) {
          setLeads(data.leads);
        }
      })
      .catch(() => {});

    fetch("/api/bookings")
      .then((r) => r.json())
      .then((data) => {
        if (data?.mode === "supabase" && Array.isArray(data.bookings)) {
          setBookings(data.bookings);
        }
      })
      .catch(() => {});
  }, []);

  const addLead = useCallback((lead: TrialLead) => {
    setLeads((prev) => {
      const next = [lead, ...prev.filter((l) => l.id !== lead.id)];
      try {
        localStorage.setItem(LEADS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore
      }
      return next;
    });
  }, []);

  const updateLeadStatus = useCallback(async (id: string, status: LeadStatus) => {
    setLeads((prev) => {
      const next = prev.map((l) => (l.id === id ? { ...l, status } : l));
      try {
        localStorage.setItem(LEADS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore
      }
      return next;
    });

    try {
      await fetch("/api/leads", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });
    } catch {
      // Optimistic demo update already applied
    }
  }, []);

  const addBooking = useCallback((booking: ClassBooking) => {
    setBookings((prev) => {
      const next = [booking, ...prev.filter((b) => b.id !== booking.id)];
      try {
        localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore
      }
      return next;
    });
  }, []);

  const addTimetableSession = useCallback((session: ClassSession) => {
    setTimetable((prev) => {
      const next = [session, ...prev];
      try {
        localStorage.setItem(TIMETABLE_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore
      }
      return next;
    });
  }, []);

  const updateSessionSpots = useCallback((id: string, delta: number) => {
    setTimetable((prev) => {
      const next = prev.map((cls) =>
        cls.id === id
          ? { ...cls, spotsLeft: Math.max(0, Math.min(30, cls.spotsLeft + delta)) }
          : cls
      );
      try {
        localStorage.setItem(TIMETABLE_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore
      }
      return next;
    });
  }, []);

  const brandName = customBrand.trim() || "KINETIX LAB";

  const openTrial = (goal?: string) => {
    if (goal) {
      setTrialGoal(goal);
    }
    setTrialOpen(true);
  };

  const openVideo = () => setVideoOpen(true);

  const isAdminRoute = pathname.startsWith("/admin");

  return (
    <LabUIContext.Provider
      value={{
        demoTier,
        setDemoTier,
        brandName,
        setCustomBrand,
        openTrial,
        openVideo,
        leads,
        addLead,
        updateLeadStatus,
        bookings,
        addBooking,
        timetable,
        addTimetableSession,
        updateSessionSpots,
      }}
    >
      <Suspense fallback={null}>
        <SalesDemoBar
          demoTier={demoTier}
          setDemoTier={setDemoTier}
          customBrand={customBrand}
          setCustomBrand={setCustomBrand}
        />
      </Suspense>

      <div className="min-h-screen flex flex-col bg-[#0D0806] text-white overflow-x-hidden">
        <main className="flex-1">{children}</main>

        {!isAdminRoute && <Footer />}

        <FreeTrialModal
          open={trialOpen}
          onOpenChange={setTrialOpen}
          defaultPlan={trialGoal}
        />
        <WatchVideoModal
          open={videoOpen}
          onOpenChange={setVideoOpen}
          onBookTrial={() => openTrial()}
        />
      </div>
    </LabUIContext.Provider>
  );
}
