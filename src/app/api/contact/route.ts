import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { scoreMessage } from "@/lib/analytics";

async function buildVisitorContext(sessionId: string | null) {
  if (!sessionId) return {};

  const supabase = createAdminClient();

  const [{ data: visitor }, { data: events }, { data: signals }] =
    await Promise.all([
      supabase.from("visitors").select("*").eq("session_id", sessionId).maybeSingle(),
      supabase
        .from("page_events")
        .select("section, event_type, duration_ms, created_at")
        .eq("session_id", sessionId)
        .order("created_at", { ascending: true }),
      supabase
        .from("form_signals")
        .select("*")
        .eq("session_id", sessionId)
        .maybeSingle(),
    ]);

  const sectionDwell: Record<string, number> = {};
  for (const event of events ?? []) {
    if (event.event_type === "section_dwell") {
      sectionDwell[event.section] =
        (sectionDwell[event.section] ?? 0) + (event.duration_ms ?? 0);
    }
  }

  return {
    visitor,
    sectionsViewed: [...new Set((events ?? []).map((e) => e.section))],
    sectionDwellMs: sectionDwell,
    formSignals: signals,
  };
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { sessionId, name, email, message } = body;

    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      return NextResponse.json({ error: "All fields required" }, { status: 400 });
    }

    const { score, label } = scoreMessage(name, email, message);
    const visitorContext = await buildVisitorContext(sessionId ?? null);
    const supabase = createAdminClient();

    const { error } = await supabase.from("messages").insert({
      session_id: sessionId ?? null,
      name: name.trim(),
      email: email.trim(),
      message: message.trim(),
      signal_score: score,
      signal_label: label,
      visitor_context: visitorContext,
    });

    if (error) {
      return NextResponse.json({ error: "Could not save message" }, { status: 500 });
    }

    if (sessionId) {
      await supabase.from("form_signals").delete().eq("session_id", sessionId);
    }

    return NextResponse.json({ ok: true, signal: label });
  } catch {
    return NextResponse.json({ error: "Submission failed" }, { status: 500 });
  }
}
