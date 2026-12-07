"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import {
  Activity,
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  CreditCard,
  DollarSign,
  ExternalLink,
  LayoutDashboard,
  LogOut,
  MessageCircle,
  Minus,
  Plus,
  QrCode,
  ScanLine,
  UserPlus,
  Users,
  Zap,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { QRCodeSVG } from "qrcode.react";
import { SilkLink } from "@/components/SilkLink";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { useLabUI } from "@/components/providers/LabUIProvider";
import {
  DAYS_OF_WEEK,
  PRICING_TIERS,
  type DayOfWeek,
} from "@/data/kinetixData";
import {
  getActiveSession,
  signOutAll,
  type KinetixSession,
} from "@/lib/auth";
import {
  MONTHLY_REVENUE_DATA,
  WEEKLY_CHECKINS_DATA,
  type LeadStatus,
} from "@/lib/demoStore";
import { cn } from "@/lib/utils";

type AdminTab =
  | "overview"
  | "leads"
  | "bookings"
  | "timetable"
  | "memberships";

const NAV_ITEMS: { id: AdminTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "leads", label: "Trial Leads", icon: UserPlus },
  { id: "bookings", label: "Class Bookings", icon: CalendarDays },
  { id: "timetable", label: "Timetable Manager", icon: Activity },
  { id: "memberships", label: "Memberships", icon: CreditCard },
];

const LEAD_STATUSES: LeadStatus[] = ["New", "Contacted", "Joined"];

export default function AdminDashboardPage() {
  const router = useRouter();
  const {
    brandName,
    leads,
    updateLeadStatus,
    bookings,
    timetable,
    addTimetableSession,
    updateSessionSpots,
  } = useLabUI();

  const [session, setSession] = useState<KinetixSession | null>(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [chartMode, setChartMode] = useState<"checkins" | "revenue">("checkins");

  // Timetable Manager state
  const [filterDay, setFilterDay] = useState<DayOfWeek>("Mon");
  const [newClassName, setNewClassName] = useState("");
  const [newClassDay, setNewClassDay] = useState<DayOfWeek>("Mon");
  const [newClassTime, setNewClassTime] = useState("18:30");
  const [newClassCoach, setNewClassCoach] = useState("Marcus Vance");
  const [newClassDuration, setNewClassDuration] = useState("45 min");
  const [newClassIntensity, setNewClassIntensity] = useState<"Strength" | "HIIT" | "Recovery">("Strength");
  const [newClassSpots, setNewClassSpots] = useState(8);
  const [newClassZone, setNewClassZone] = useState("Powerlifting Turf");

  // QR Check-in Simulator state
  const [simulatedScans, setSimulatedScans] = useState(0);
  const [scanFlash, setScanFlash] = useState(false);

  useEffect(() => {
    let active = true;
    getActiveSession().then((sess) => {
      if (!active) return;
      if (!sess || sess.role !== "admin") {
        router.replace("/login");
        return;
      }
      setSession(sess);
      setCheckingAuth(false);
    });
    return () => {
      active = false;
    };
  }, [router]);

  const handleSignOut = async () => {
    await signOutAll();
    router.replace("/login");
  };

  const handleAddClass = (e: FormEvent) => {
    e.preventDefault();
    if (!newClassName.trim()) return;

    addTimetableSession({
      id: `custom-${Date.now()}`,
      day: newClassDay,
      name: newClassName.trim(),
      time: newClassTime,
      coach: newClassCoach,
      duration: newClassDuration,
      intensity: newClassIntensity,
      spotsLeft: Number(newClassSpots) || 6,
      zone: newClassZone,
    });
    setFilterDay(newClassDay);
    setNewClassName("");
  };

  const handleSimulateScan = () => {
    setSimulatedScans((c) => c + 1);
    setScanFlash(true);
    setTimeout(() => setScanFlash(false), 1800);
  };

  const newLeadsCount = useMemo(
    () => leads.filter((l) => l.status === "New").length,
    [leads]
  );

  const daySessions = useMemo(
    () => timetable.filter((c) => c.day === filterDay),
    [timetable, filterDay]
  );

  if (checkingAuth || !session) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#0D0806] text-white p-6">
        <div className="h-10 w-10 rounded-full border-2 border-[#FF441A]/30 border-t-[#FF441A] animate-spin mb-4" />
        <p className="font-mono-metric text-xs uppercase tracking-widest text-[#B8AEA8]">
          Verifying Admin Access...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0D0806] text-white">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Sidebar Navigation */}
          <aside className="lg:col-span-3 xl:col-span-2 lg:sticky lg:top-6 liquid-glass rounded-3xl p-5 space-y-6">
            <div className="flex items-center justify-between lg:justify-start gap-2.5">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FF441A]/20 border border-[#FF441A]/50">
                  <Zap className="h-4 w-4 fill-[#FF441A] text-[#FF441A]" />
                </span>
                <div>
                  <p className="font-display text-sm font-extrabold tracking-tight text-white">
                    {brandName}
                  </p>
                  <p className="font-mono-metric text-[10px] text-[#FF441A]">
                    OWNER CONSOLE
                  </p>
                </div>
              </div>
            </div>

            {/* Nav Items */}
            <nav className="flex lg:flex-col gap-1.5 overflow-x-auto pb-1 lg:pb-0">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTab(item.id)}
                    className={cn(
                      "flex items-center gap-2.5 whitespace-nowrap rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-medium transition-all cursor-pointer",
                      active
                        ? "bg-[#FF441A] text-white shadow-[0_8px_22px_-6px_rgba(255,68,26,0.7)]"
                        : "text-[#B8AEA8] hover:bg-white/[0.06] hover:text-white"
                    )}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>

            <div className="border-t border-white/10 pt-4 space-y-2">
              <SilkLink
                href="/"
                className="flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium text-[#B8AEA8] hover:bg-white/[0.06] hover:text-white transition-colors"
              >
                <ArrowLeft className="h-3.5 w-3.5 text-[#FF441A]" />
                Back to Live Site
              </SilkLink>
              <button
                type="button"
                onClick={handleSignOut}
                className="flex w-full items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium text-[#B8AEA8] hover:bg-white/[0.06] hover:text-[#FF441A] transition-colors cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
                Sign Out
              </button>
            </div>
          </aside>

          {/* Main Dashboard Workspace */}
          <div className="lg:col-span-9 xl:col-span-10 space-y-6">
            {/* Header Bar */}
            <div className="liquid-glass rounded-3xl px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="font-mono-metric text-[11px] uppercase tracking-widest text-[#FF441A]">
                  {session.mode === "supabase" ? "LIVE POSTGRESQL" : "DEMO SESSION"} • {session.email}
                </p>
                <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white mt-0.5">
                  {NAV_ITEMS.find((n) => n.id === activeTab)?.label}
                </h1>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <Badge variant="glass">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  FLOOR TELEMETRY ONLINE
                </Badge>
                <SilkLink
                  href="/"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.06] border border-white/15 px-4 py-2 text-xs font-semibold text-white hover:border-[#FF441A]/60 transition-colors"
                >
                  Live Site
                  <ExternalLink className="h-3.5 w-3.5 text-[#FF441A]" />
                </SilkLink>
              </div>
            </div>

            {/* KPI Cards (Always visible on Overview, or top summary) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              <div className="liquid-glass rounded-2xl p-5 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono-metric text-[11px] uppercase text-[#B8AEA8]">
                    Active Members
                  </span>
                  <Users className="h-4 w-4 text-[#FF441A]" />
                </div>
                <p className="font-mono-metric text-3xl font-bold text-white">642</p>
                <p className="font-mono-metric text-xs text-emerald-400">
                  +14.2% vs last month
                </p>
              </div>

              <div className="liquid-glass rounded-2xl p-5 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono-metric text-[11px] uppercase text-[#B8AEA8]">
                    New Trial Leads
                  </span>
                  <UserPlus className="h-4 w-4 text-[#FF441A]" />
                </div>
                <p className="font-mono-metric text-3xl font-bold text-white">
                  {leads.length}
                </p>
                <p className="font-mono-metric text-xs text-[#FF441A]">
                  {newLeadsCount} awaiting follow-up
                </p>
              </div>

              <div className="liquid-glass rounded-2xl p-5 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono-metric text-[11px] uppercase text-[#B8AEA8]">
                    Monthly Revenue
                  </span>
                  <DollarSign className="h-4 w-4 text-[#FF441A]" />
                </div>
                <p className="font-mono-metric text-3xl font-bold text-white">
                  $84,920
                </p>
                <p className="font-mono-metric text-xs text-emerald-400">
                  +18.4% MRR growth
                </p>
              </div>

              <div className="liquid-glass rounded-2xl p-5 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono-metric text-[11px] uppercase text-[#B8AEA8]">
                    Today&apos;s Class Check-ins
                  </span>
                  <Activity className="h-4 w-4 text-[#FF441A]" />
                </div>
                <p className="font-mono-metric text-3xl font-bold text-white">
                  {186 + bookings.length + simulatedScans}
                </p>
                <p className="font-mono-metric text-xs text-[#B8AEA8]">
                  {bookings.length} live class bookings
                </p>
              </div>
            </div>

            {/* OVERVIEW: Revenue & Attendance Chart + QR Pass Preview */}
            {(activeTab === "overview" || activeTab === "memberships") && (
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
                {/* Recharts Revenue & Attendance Chart */}
                <div className="xl:col-span-8 liquid-glass rounded-3xl p-6 space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <p className="font-mono-metric text-[11px] uppercase tracking-wider text-[#FF441A]">
                        ANALYTICS TELEMETRY
                      </p>
                      <h2 className="font-display text-xl font-bold text-white">
                        {chartMode === "checkins"
                          ? "Weekly Class Check-ins"
                          : "Monthly Membership Revenue ($)"}
                      </h2>
                    </div>

                    <div className="inline-flex rounded-full bg-[#160E0B] border border-white/15 p-1 font-mono-metric text-xs self-start">
                      <button
                        type="button"
                        onClick={() => setChartMode("checkins")}
                        className={cn(
                          "rounded-full px-3.5 py-1.5 transition-all cursor-pointer",
                          chartMode === "checkins"
                            ? "bg-[#FF441A] text-white font-semibold"
                            : "text-[#B8AEA8] hover:text-white"
                        )}
                      >
                        Check-ins
                      </button>
                      <button
                        type="button"
                        onClick={() => setChartMode("revenue")}
                        className={cn(
                          "rounded-full px-3.5 py-1.5 transition-all cursor-pointer",
                          chartMode === "revenue"
                            ? "bg-[#FF441A] text-white font-semibold"
                            : "text-[#B8AEA8] hover:text-white"
                        )}
                      >
                        Revenue
                      </button>
                    </div>
                  </div>

                  <div className="h-[290px] w-full min-w-0">
                    <ResponsiveContainer width="100%" height={290} minWidth={0}>
                      {chartMode === "checkins" ? (
                        <BarChart data={WEEKLY_CHECKINS_DATA}>
                          <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="rgba(255,255,255,0.08)"
                            vertical={false}
                          />
                          <XAxis
                            dataKey="day"
                            stroke="#B8AEA8"
                            fontSize={12}
                            tickLine={false}
                            axisLine={false}
                          />
                          <YAxis
                            stroke="#B8AEA8"
                            fontSize={12}
                            tickLine={false}
                            axisLine={false}
                          />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: "#160E0B",
                              border: "1px solid rgba(255,255,255,0.18)",
                              borderRadius: "12px",
                              color: "#FFFFFF",
                              fontSize: "12px",
                            }}
                          />
                          <Bar
                            dataKey="checkins"
                            name="Check-ins"
                            fill="#FF441A"
                            radius={[8, 8, 0, 0]}
                          />
                        </BarChart>
                      ) : (
                        <AreaChart data={MONTHLY_REVENUE_DATA}>
                          <defs>
                            <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#FF441A" stopOpacity={0.55} />
                              <stop offset="95%" stopColor="#FF441A" stopOpacity={0.02} />
                            </linearGradient>
                          </defs>
                          <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="rgba(255,255,255,0.08)"
                            vertical={false}
                          />
                          <XAxis
                            dataKey="month"
                            stroke="#B8AEA8"
                            fontSize={12}
                            tickLine={false}
                            axisLine={false}
                          />
                          <YAxis
                            stroke="#B8AEA8"
                            fontSize={12}
                            tickLine={false}
                            axisLine={false}
                          />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: "#160E0B",
                              border: "1px solid rgba(255,255,255,0.18)",
                              borderRadius: "12px",
                              color: "#FFFFFF",
                              fontSize: "12px",
                            }}
                          />
                          <Area
                            type="monotone"
                            dataKey="revenue"
                            name="MRR ($)"
                            stroke="#FF441A"
                            strokeWidth={2.5}
                            fillOpacity={1}
                            fill="url(#revGrad)"
                          />
                        </AreaChart>
                      )}
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* QR Member Pass Preview */}
                <div className="xl:col-span-4 liquid-glass rounded-3xl p-6 flex flex-col justify-between gap-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-mono-metric text-[11px] uppercase tracking-wider text-[#FF441A]">
                        FRONT-DESK CHECK-IN
                      </p>
                      <h2 className="font-display text-xl font-bold text-white">
                        QR Member Pass Preview
                      </h2>
                    </div>
                    <QrCode className="h-5 w-5 text-[#FF441A]" />
                  </div>

                  <div className="rounded-2xl bg-[#160E0B]/90 border border-[#FF441A]/35 p-5 flex flex-col items-center text-center space-y-3">
                    <div className="rounded-2xl bg-white p-3 shadow-[0_0_30px_rgba(255,68,26,0.25)]">
                      <QRCodeSVG
                        value={`KINETIX-PASS::${brandName}::KL-VIP-0001::BLACK-LAB`}
                        size={132}
                        bgColor="#FFFFFF"
                        fgColor="#0D0806"
                        level="M"
                      />
                    </div>
                    <div>
                      <p className="font-display text-sm font-extrabold tracking-wider text-white uppercase">
                        {brandName} BLACK
                      </p>
                      <p className="font-mono-metric text-[11px] text-[#B8AEA8]">
                        MEMBER ID: KL-VIP-0001 • 24/7 ACCESS
                      </p>
                    </div>
                  </div>

                  <Button
                    type="button"
                    onClick={handleSimulateScan}
                    variant={scanFlash ? "glass" : "default"}
                    className={cn(
                      "w-full",
                      scanFlash && "border-emerald-400/60 text-emerald-300"
                    )}
                  >
                    {scanFlash ? (
                      <>
                        <CheckCircle2 className="h-4 w-4" />
                        Check-in Logged (+1)
                      </>
                    ) : (
                      <>
                        <ScanLine className="h-4 w-4" />
                        Simulate Front-Desk Scan
                      </>
                    )}
                  </Button>
                </div>
              </div>
            )}

            {/* MEMBERSHIPS TIER SUMMARY */}
            {activeTab === "memberships" && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {PRICING_TIERS.map((tier, idx) => (
                  <div
                    key={tier.id}
                    className="liquid-glass rounded-3xl p-6 space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono-metric text-xs uppercase text-[#FF441A]">
                        {tier.name}
                      </span>
                      <Badge variant="glass">
                        {[248, 286, 108][idx]} MEMBERS
                      </Badge>
                    </div>
                    <p className="font-mono-metric text-3xl font-bold text-white">
                      ${tier.monthlyPrice}
                      <span className="text-sm text-[#B8AEA8]">/mo</span>
                    </p>
                    <p className="text-xs text-[#B8AEA8]">{tier.tagline}</p>
                  </div>
                ))}
              </div>
            )}

            {/* TRIAL LEADS TABLE */}
            {(activeTab === "overview" || activeTab === "leads") && (
              <div className="liquid-glass rounded-3xl p-6 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <p className="font-mono-metric text-[11px] uppercase tracking-wider text-[#FF441A]">
                      SYNCED WITH /API/LEADS
                    </p>
                    <h2 className="font-display text-xl font-bold text-white">
                      Live Trial Leads ({leads.length})
                    </h2>
                  </div>
                  <Badge variant="muted">
                    STATUS PIPELINE: NEW → CONTACTED → JOINED
                  </Badge>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-white/10 font-mono-metric text-[11px] uppercase tracking-wider text-[#B8AEA8]">
                        <th className="py-3 pr-4">Prospect</th>
                        <th className="py-3 pr-4">Goal &amp; Window</th>
                        <th className="py-3 pr-4">Status</th>
                        <th className="py-3 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10 text-sm">
                      {leads.map((lead) => {
                        const waDigits = lead.phone.replace(/\D/g, "") || "15550192834";
                        const waHref = `https://wa.me/${waDigits}?text=${encodeURIComponent(
                          `Hi ${lead.name}! This is ${brandName} following up on your Free Trial pass for ${lead.goal} (${lead.preferred_time}). Ready to lock in your tour?`
                        )}`;

                        return (
                          <tr key={lead.id} className="hover:bg-white/[0.02]">
                            <td className="py-3.5 pr-4">
                              <p className="font-semibold text-white">{lead.name}</p>
                              <p className="font-mono-metric text-xs text-[#B8AEA8]">
                                {lead.phone}
                              </p>
                            </td>
                            <td className="py-3.5 pr-4">
                              <p className="text-white/90">{lead.goal}</p>
                              <p className="font-mono-metric text-xs text-[#B8AEA8]">
                                {lead.preferred_time}
                              </p>
                            </td>
                            <td className="py-3.5 pr-4">
                              <div className="inline-flex flex-wrap gap-1">
                                {LEAD_STATUSES.map((st) => {
                                  const active = lead.status === st;
                                  return (
                                    <button
                                      key={st}
                                      type="button"
                                      onClick={() => updateLeadStatus(lead.id, st)}
                                      className={cn(
                                        "rounded-full px-2.5 py-1 font-mono-metric text-[10px] font-semibold border transition-all cursor-pointer",
                                        active
                                          ? st === "Joined"
                                            ? "bg-emerald-500/20 border-emerald-400/50 text-emerald-300"
                                            : st === "Contacted"
                                            ? "bg-amber-500/20 border-amber-400/50 text-amber-300"
                                            : "bg-[#FF441A]/20 border-[#FF441A]/60 text-[#FF441A]"
                                          : "bg-white/[0.04] border-white/10 text-[#B8AEA8] hover:text-white"
                                      )}
                                    >
                                      {st}
                                    </button>
                                  );
                                })}
                              </div>
                            </td>
                            <td className="py-3.5 text-right">
                              <a
                                href={waHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/40 px-3 py-1.5 font-mono-metric text-xs font-semibold text-emerald-300 hover:bg-emerald-500/25 transition-colors"
                              >
                                <MessageCircle className="h-3.5 w-3.5" />
                                WhatsApp
                              </a>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* CLASS BOOKINGS TABLE */}
            {(activeTab === "overview" || activeTab === "bookings") && (
              <div className="liquid-glass rounded-3xl p-6 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <p className="font-mono-metric text-[11px] uppercase tracking-wider text-[#FF441A]">
                      SYNCED WITH /API/BOOKINGS
                    </p>
                    <h2 className="font-display text-xl font-bold text-white">
                      Class Bookings ({bookings.length})
                    </h2>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-white/10 font-mono-metric text-[11px] uppercase tracking-wider text-[#B8AEA8]">
                        <th className="py-3 pr-4">Member</th>
                        <th className="py-3 pr-4">Class</th>
                        <th className="py-3 pr-4">Phone</th>
                        <th className="py-3 text-right">State</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10 text-sm">
                      {bookings.map((bk) => (
                        <tr key={bk.id} className="hover:bg-white/[0.02]">
                          <td className="py-3.5 pr-4 font-semibold text-white">
                            {bk.member_name}
                          </td>
                          <td className="py-3.5 pr-4">
                            <span className="text-white/90">
                              {bk.class_name || bk.class_id}
                            </span>
                            <span className="ml-2 font-mono-metric text-xs text-[#B8AEA8]">
                              ({bk.class_id})
                            </span>
                          </td>
                          <td className="py-3.5 pr-4 font-mono-metric text-xs text-[#B8AEA8]">
                            {bk.phone}
                          </td>
                          <td className="py-3.5 text-right">
                            <Badge variant="default">CONFIRMED</Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* TIMETABLE MANAGER */}
            {(activeTab === "overview" || activeTab === "timetable") && (
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
                {/* Add New Class Form */}
                <form
                  onSubmit={handleAddClass}
                  className="xl:col-span-5 liquid-glass rounded-3xl p-6 space-y-4"
                >
                  <div>
                    <p className="font-mono-metric text-[11px] uppercase tracking-wider text-[#FF441A]">
                      TIMETABLE MANAGER
                    </p>
                    <h2 className="font-display text-xl font-bold text-white">
                      Add New Class Session
                    </h2>
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-mono-metric text-xs uppercase text-[#B8AEA8]">
                      Class Name
                    </label>
                    <Input
                      required
                      placeholder="e.g. Sprint & Force Plate Lab"
                      value={newClassName}
                      onChange={(e) => setNewClassName(e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <label className="font-mono-metric text-xs uppercase text-[#B8AEA8]">
                        Day
                      </label>
                      <Select
                        value={newClassDay}
                        onChange={(e) => setNewClassDay(e.target.value as DayOfWeek)}
                      >
                        {DAYS_OF_WEEK.map((d) => (
                          <option key={d} value={d}>
                            {d}
                          </option>
                        ))}
                      </Select>
                    </div>
                    <div className="space-y-1.5">
                      <label className="font-mono-metric text-xs uppercase text-[#B8AEA8]">
                        Time
                      </label>
                      <Input
                        value={newClassTime}
                        onChange={(e) => setNewClassTime(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <label className="font-mono-metric text-xs uppercase text-[#B8AEA8]">
                        Coach
                      </label>
                      <Select
                        value={newClassCoach}
                        onChange={(e) => setNewClassCoach(e.target.value)}
                      >
                        <option value="Marcus Vance">Marcus Vance</option>
                        <option value="Elena Rostova">Elena Rostova</option>
                        <option value="Devon Brooks">Devon Brooks</option>
                        <option value="Sora Takahashi">Sora Takahashi</option>
                      </Select>
                    </div>
                    <div className="space-y-1.5">
                      <label className="font-mono-metric text-xs uppercase text-[#B8AEA8]">
                        Intensity
                      </label>
                      <Select
                        value={newClassIntensity}
                        onChange={(e) =>
                          setNewClassIntensity(
                            e.target.value as "Strength" | "HIIT" | "Recovery"
                          )
                        }
                      >
                        <option value="Strength">Strength</option>
                        <option value="HIIT">HIIT</option>
                        <option value="Recovery">Recovery</option>
                      </Select>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <div className="space-y-1.5">
                      <label className="font-mono-metric text-xs uppercase text-[#B8AEA8]">
                        Duration
                      </label>
                      <Input
                        value={newClassDuration}
                        onChange={(e) => setNewClassDuration(e.target.value)}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="font-mono-metric text-xs uppercase text-[#B8AEA8]">
                        Spots
                      </label>
                      <Input
                        type="number"
                        min={1}
                        max={30}
                        value={newClassSpots}
                        onChange={(e) => setNewClassSpots(Number(e.target.value))}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="font-mono-metric text-xs uppercase text-[#B8AEA8]">
                        Zone
                      </label>
                      <Select
                        value={newClassZone}
                        onChange={(e) => setNewClassZone(e.target.value)}
                      >
                        <option value="Powerlifting Turf">Turf</option>
                        <option value="Cardio Deck">Cardio</option>
                        <option value="Olympic Pool">Pool</option>
                        <option value="Recovery & Sauna">Sauna</option>
                      </Select>
                    </div>
                  </div>

                  <Button type="submit" className="w-full">
                    Publish to Live Timetable »
                  </Button>
                </form>

                {/* Live Spot Adjuster */}
                <div className="xl:col-span-7 liquid-glass rounded-3xl p-6 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <h2 className="font-display text-xl font-bold text-white">
                      Adjust Class Spots ({filterDay})
                    </h2>
                    <div className="inline-flex flex-wrap gap-1 rounded-full bg-[#160E0B] border border-white/15 p-1">
                      {DAYS_OF_WEEK.map((d) => (
                        <button
                          key={d}
                          type="button"
                          onClick={() => setFilterDay(d)}
                          className={cn(
                            "rounded-full px-3 py-1 font-mono-metric text-xs cursor-pointer transition-colors",
                            filterDay === d
                              ? "bg-[#FF441A] text-white font-semibold"
                              : "text-[#B8AEA8] hover:text-white"
                          )}
                        >
                          {d}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
                    {daySessions.map((cls) => (
                      <div
                        key={cls.id}
                        className="rounded-2xl bg-[#160E0B]/80 border border-white/10 px-4 py-3 flex items-center justify-between gap-3"
                      >
                        <div>
                          <p className="font-semibold text-sm text-white">
                            <span className="font-mono-metric text-[#FF441A] mr-2">
                              {cls.time}
                            </span>
                            {cls.name}
                          </p>
                          <p className="text-xs text-[#B8AEA8]">
                            {cls.coach} • {cls.intensity} • {cls.zone}
                          </p>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            aria-label="Decrease spots"
                            onClick={() => updateSessionSpots(cls.id, -1)}
                            className="flex h-7 w-7 items-center justify-center rounded-full bg-white/[0.06] border border-white/15 text-white hover:border-[#FF441A] cursor-pointer"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="font-mono-metric text-xs font-bold text-[#FF441A] min-w-[68px] text-center">
                            {cls.spotsLeft} SPOTS
                          </span>
                          <button
                            type="button"
                            aria-label="Increase spots"
                            onClick={() => updateSessionSpots(cls.id, 1)}
                            className="flex h-7 w-7 items-center justify-center rounded-full bg-white/[0.06] border border-white/15 text-white hover:border-[#FF441A] cursor-pointer"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
