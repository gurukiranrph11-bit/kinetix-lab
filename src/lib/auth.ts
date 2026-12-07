"use client";

import { getSupabaseClient } from "@/lib/supabase";

export type AuthRole = "admin" | "member";

export interface KinetixSession {
  email: string;
  role: AuthRole;
  name: string;
  mode: "supabase" | "demo";
}

const SESSION_KEY = "kinetix_auth_session";
const COOKIE_NAME = "kinetix_demo_session";

export function setDemoSession(session: KinetixSession): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  document.cookie = `${COOKIE_NAME}=${session.role}; path=/; max-age=86400; SameSite=Lax`;
}

export function clearSession(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(SESSION_KEY);
  document.cookie = `${COOKIE_NAME}=; path=/; max-age=0; SameSite=Lax`;
}

export async function getActiveSession(): Promise<KinetixSession | null> {
  if (typeof window === "undefined") return null;

  // 1. Check Supabase session if configured
  const supabase = getSupabaseClient();
  if (supabase) {
    try {
      const { data } = await supabase.auth.getSession();
      if (data.session?.user) {
        const email = data.session.user.email || "admin@kinetixlab.com";
        const roleMeta = data.session.user.user_metadata?.role;
        return {
          email,
          role: roleMeta === "member" ? "member" : "admin",
          name: data.session.user.user_metadata?.name || "Gym Owner",
          mode: "supabase",
        };
      }
    } catch {
      // Fall back to demo session check
    }
  }

  // 2. Check demo session in localStorage / cookie
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (raw) {
      return JSON.parse(raw) as KinetixSession;
    }
  } catch {
    // Ignore parse error
  }

  if (document.cookie.includes(`${COOKIE_NAME}=admin`)) {
    return {
      email: "owner@kinetixlab.com",
      role: "admin",
      name: "Lab Owner (Demo)",
      mode: "demo",
    };
  }

  return null;
}

export async function signOutAll(): Promise<void> {
  const supabase = getSupabaseClient();
  if (supabase) {
    try {
      await supabase.auth.signOut();
    } catch {
      // Ignore signout error
    }
  }
  clearSession();
}
