import { NextResponse } from "next/server";
import { buildWhatsAppRedirect, getSupabaseClient } from "@/lib/supabase";
import { getServerDemoLeads, type LeadStatus } from "@/lib/demoStore";

interface LeadPayload {
  name?: string;
  phone?: string;
  goal?: string;
  preferred_time?: string;
}

interface PatchLeadPayload {
  id?: string;
  status?: LeadStatus;
}

export async function GET() {
  const supabase = getSupabaseClient();

  if (supabase) {
    const { data, error } = await supabase
      .from("trial_leads")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error && data) {
      return NextResponse.json({ ok: true, mode: "supabase", leads: data });
    }
  }

  return NextResponse.json({
    ok: true,
    mode: "demo",
    leads: getServerDemoLeads(),
  });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as LeadPayload;
    const name = body.name?.trim() ?? "";
    const phone = body.phone?.trim() ?? "";
    const goal = body.goal?.trim() || "Strength & Conditioning";
    const preferred_time = body.preferred_time?.trim() || "Morning (06:00 – 10:00)";

    if (!name || !phone) {
      return NextResponse.json(
        { error: "Name and phone number are required." },
        { status: 400 }
      );
    }

    const supabase = getSupabaseClient();
    const whatsappUrl = buildWhatsAppRedirect(
      `Hi KINETIX LAB! I'd like to claim my Free Trial Pass.\nName: ${name}\nPhone: ${phone}\nGoal: ${goal}\nPreferred Time: ${preferred_time}`
    );

    if (supabase) {
      const { data, error } = await supabase
        .from("trial_leads")
        .insert([{ name, phone, goal, preferred_time, status: "New" }])
        .select()
        .single();

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
      }

      return NextResponse.json({
        ok: true,
        mode: "supabase",
        lead: data,
        whatsappUrl,
      });
    }

    const newLead = {
      id: `demo-lead-${Date.now()}`,
      name,
      phone,
      goal,
      preferred_time,
      status: "New" as const,
      created_at: new Date().toISOString(),
    };
    getServerDemoLeads().unshift(newLead);

    return NextResponse.json({
      ok: true,
      mode: "demo",
      lead: newLead,
      whatsappUrl,
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}

export async function PATCH(request: Request) {
  try {
    const body = (await request.json()) as PatchLeadPayload;
    const id = body.id?.trim();
    const status = body.status;

    if (!id || !status || !["New", "Contacted", "Joined"].includes(status)) {
      return NextResponse.json(
        { error: "Valid lead id and status are required." },
        { status: 400 }
      );
    }

    const supabase = getSupabaseClient();
    if (supabase) {
      const { data, error } = await supabase
        .from("trial_leads")
        .update({ status })
        .eq("id", id)
        .select()
        .single();

      if (!error && data) {
        return NextResponse.json({ ok: true, mode: "supabase", lead: data });
      }
    }

    const leads = getServerDemoLeads();
    const match = leads.find((l) => l.id === id);
    if (match) {
      match.status = status;
    }

    return NextResponse.json({
      ok: true,
      mode: "demo",
      lead: match ?? { id, status },
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
