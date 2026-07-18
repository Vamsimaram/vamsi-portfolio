import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { getGeoFromHeaders, parseDevice } from "@/lib/analytics";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { sessionId, section, eventType, durationMs, metadata } = body;

    if (!sessionId || !section || !eventType) {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }

    const supabase = createAdminClient();
    const headers = request.headers;
    const geo = getGeoFromHeaders(headers);
    const referrer = headers.get("referer") || null;
    const userAgent = headers.get("user-agent") || null;

    const { data: existing } = await supabase
      .from("visitors")
      .select("id, visit_count")
      .eq("session_id", sessionId)
      .maybeSingle();

    if (existing) {
      await supabase
        .from("visitors")
        .update({
          last_seen: new Date().toISOString(),
          visit_count: existing.visit_count + (eventType === "session_start" ? 1 : 0),
          is_returning: existing.visit_count >= 1,
          country: geo.country ?? undefined,
          city: geo.city ?? undefined,
          region: geo.region ?? undefined,
        })
        .eq("session_id", sessionId);
    } else if (eventType === "session_start") {
      await supabase.from("visitors").insert({
        session_id: sessionId,
        country: geo.country,
        city: geo.city,
        region: geo.region,
        referrer,
        user_agent: userAgent,
        device_type: parseDevice(userAgent),
      });
    }

    if (eventType !== "session_start") {
      await supabase.from("page_events").insert({
        session_id: sessionId,
        section,
        event_type: eventType,
        duration_ms: durationMs ?? 0,
        metadata: metadata ?? {},
      });
    }

    if (eventType === "contact_view") {
      await supabase.from("form_signals").upsert(
        {
          session_id: sessionId,
          reached_contact: true,
          updated_at: new Date().toISOString(),
        },
        { onConflict: "session_id" }
      );
    }

    if (eventType === "form_focus" && metadata?.field) {
      const { data: signal } = await supabase
        .from("form_signals")
        .select("focused_fields")
        .eq("session_id", sessionId)
        .maybeSingle();

      const fields = new Set<string>(signal?.focused_fields ?? []);
      fields.add(String(metadata.field));

      await supabase.from("form_signals").upsert(
        {
          session_id: sessionId,
          focused_fields: Array.from(fields),
          reached_contact: true,
          updated_at: new Date().toISOString(),
        },
        { onConflict: "session_id" }
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Tracking failed" }, { status: 500 });
  }
}
