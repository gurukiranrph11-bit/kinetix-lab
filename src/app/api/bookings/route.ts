import { NextResponse } from "next/server";
import { buildWhatsAppRedirect, getSupabaseClient } from "@/lib/supabase";
import { getServerDemoBookings } from "@/lib/demoStore";

interface BookingPayload {
  class_id?: string;
  class_name?: string;
  member_name?: string;
  phone?: string;
}

export async function GET() {
  const supabase = getSupabaseClient();

  if (supabase) {
    const { data, error } = await supabase
      .from("class_bookings")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error && data) {
      return NextResponse.json({ ok: true, mode: "supabase", bookings: data });
    }
  }

  return NextResponse.json({
    ok: true,
    mode: "demo",
    bookings: getServerDemoBookings(),
  });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as BookingPayload;
    const class_id = body.class_id?.trim() ?? "";
    const class_name = body.class_name?.trim() || class_id;
    const member_name = body.member_name?.trim() ?? "";
    const phone = body.phone?.trim() ?? "";

    if (!class_id || !member_name || !phone) {
      return NextResponse.json(
        { error: "Class ID, member name, and phone are required." },
        { status: 400 }
      );
    }

    const supabase = getSupabaseClient();
    const whatsappUrl = buildWhatsAppRedirect(
      `Hi KINETIX LAB! Confirming my class spot reservation.\nClass: ${class_name} (${class_id})\nMember: ${member_name}\nPhone: ${phone}`
    );

    if (supabase) {
      const { data, error } = await supabase
        .from("class_bookings")
        .insert([{ class_id, class_name, member_name, phone }])
        .select()
        .single();

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
      }

      return NextResponse.json({
        ok: true,
        mode: "supabase",
        booking: data,
        whatsappUrl,
      });
    }

    const newBooking = {
      id: `demo-booking-${Date.now()}`,
      class_id,
      class_name,
      member_name,
      phone,
      created_at: new Date().toISOString(),
    };
    getServerDemoBookings().unshift(newBooking);

    return NextResponse.json({
      ok: true,
      mode: "demo",
      booking: newBooking,
      whatsappUrl,
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
