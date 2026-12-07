"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { KeyRound, Loader2, Shield, UserCheck, Zap } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useLabUI } from "@/components/providers/LabUIProvider";
import { setDemoSession, type AuthRole } from "@/lib/auth";
import { getSupabaseClient } from "@/lib/supabase";
import { cn } from "@/lib/utils";

export default function LoginPage() {
  const router = useRouter();
  const { brandName } = useLabUI();
  const [role, setRole] = useState<AuthRole>("admin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleDemoAdminLogin = () => {
    setDemoSession({
      email: "owner@kinetixlab.com",
      role: "admin",
      name: `${brandName} Owner`,
      mode: "demo",
    });
    router.push("/admin");
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setErrorMsg("Enter email and password, or use 1-Click Demo Admin Login.");
      return;
    }

    setLoading(true);
    setErrorMsg(null);

    try {
      const supabase = getSupabaseClient();
      if (supabase) {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

        if (error) {
          throw new Error(error.message);
        }

        if (data.session) {
          setDemoSession({
            email: data.session.user.email || email.trim(),
            role,
            name: data.session.user.user_metadata?.name || "Lab Member",
            mode: "supabase",
          });
          router.push(role === "admin" ? "/admin" : "/member");
          return;
        }
      }

      // Demo mode auth fallback
      setDemoSession({
        email: email.trim(),
        role,
        name: role === "admin" ? `${brandName} Owner` : "Lab Member",
        mode: "demo",
      });
      router.push(role === "admin" ? "/admin" : "/member");
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Authentication failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10 pb-24">
      <Navbar />

      <div className="relative mt-12 sm:mt-16 flex items-center justify-center">
        {/* Ambient Burnt Amber Radial Glow */}
        <div
          className="pointer-events-none absolute h-[460px] w-[460px] rounded-full opacity-55 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, #C24512 0%, #7A2B0C 45%, transparent 75%)",
          }}
        />

        {/* Centered Liquid Glass Auth Card */}
        <div className="relative z-10 w-full max-w-md liquid-glass rounded-3xl p-6 sm:p-8 space-y-6 shadow-[0_32px_90px_rgba(0,0,0,0.8)]">
          <div className="space-y-2 text-center">
            <Badge variant="default" className="mx-auto">
              <KeyRound className="h-3.5 w-3.5" />
              {brandName} PORTAL
            </Badge>
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-white pt-1">
              Sign In to Your Lab
            </h1>
            <p className="text-sm text-[#B8AEA8]">
              Access gym telemetry, trial leads, and class reservations.
            </p>
          </div>

          {/* 1-Click Demo Admin Login */}
          <button
            type="button"
            onClick={handleDemoAdminLogin}
            className="w-full rounded-2xl bg-[#FF441A]/15 border border-[#FF441A]/55 p-4 flex items-center justify-between gap-3 text-left hover:bg-[#FF441A] hover:text-white group transition-all duration-200 cursor-pointer shadow-[0_12px_32px_-10px_rgba(255,68,26,0.45)]"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FF441A] text-white group-hover:bg-white group-hover:text-[#0D0806] transition-colors">
                <Zap className="h-5 w-5 fill-current" />
              </span>
              <div>
                <p className="font-display text-sm font-bold text-white">
                  1-Click Demo Admin Login
                </p>
                <p className="font-mono-metric text-[11px] text-[#B8AEA8] group-hover:text-white/90">
                  INSTANT ACCESS TO /ADMIN DASHBOARD
                </p>
              </div>
            </div>
            <span className="font-mono-metric text-xs font-bold text-[#FF441A] group-hover:text-white">
              ENTER »
            </span>
          </button>

          <div className="relative flex items-center justify-center">
            <div className="absolute inset-x-0 border-t border-white/10" />
            <span className="relative bg-[#160E0B] px-3 font-mono-metric text-[10px] uppercase tracking-widest text-[#B8AEA8]">
              OR CREDENTIALS
            </span>
          </div>

          {/* Role Selector */}
          <div className="grid grid-cols-2 gap-2 rounded-full bg-[#0D0806]/70 border border-white/15 p-1">
            <button
              type="button"
              onClick={() => setRole("admin")}
              className={cn(
                "flex items-center justify-center gap-2 rounded-full py-2 text-xs font-semibold transition-all cursor-pointer",
                role === "admin"
                  ? "bg-[#FF441A] text-white shadow-[0_6px_18px_-4px_rgba(255,68,26,0.65)]"
                  : "text-[#B8AEA8] hover:text-white"
              )}
            >
              <Shield className="h-3.5 w-3.5" />
              Gym Admin
            </button>
            <button
              type="button"
              onClick={() => setRole("member")}
              className={cn(
                "flex items-center justify-center gap-2 rounded-full py-2 text-xs font-semibold transition-all cursor-pointer",
                role === "member"
                  ? "bg-[#FF441A] text-white shadow-[0_6px_18px_-4px_rgba(255,68,26,0.65)]"
                  : "text-[#B8AEA8] hover:text-white"
              )}
            >
              <UserCheck className="h-3.5 w-3.5" />
              Member
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label
                htmlFor="login-email"
                className="block font-mono-metric text-xs uppercase tracking-wider text-[#B8AEA8]"
              >
                Email
              </label>
              <Input
                id="login-email"
                type="email"
                placeholder="owner@kinetixlab.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="login-password"
                className="block font-mono-metric text-xs uppercase tracking-wider text-[#B8AEA8]"
              >
                Password
              </label>
              <Input
                id="login-password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            {errorMsg && (
              <p className="text-xs font-mono-metric text-[#FF441A]">
                {errorMsg}
              </p>
            )}

            <Button type="submit" disabled={loading} size="lg" className="w-full">
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Authenticating...
                </>
              ) : (
                `Sign In as ${role === "admin" ? "Gym Admin" : "Member"} »`
              )}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
