import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { requireAdminSession } from "@/lib/admin-auth";
import { SECTIONS } from "@/lib/analytics";

export async function GET() {
  try {
    await requireAdminSession();
    const supabase = createAdminClient();
    const now = new Date();
    const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString();
    const fiveMinAgo = new Date(now.getTime() - 5 * 60 * 1000).toISOString();

    const [
      { count: totalVisitors },
      { count: weekVisitors },
      { count: totalMessages },
      { count: unreadMessages },
      { data: visitors },
      { data: messages },
      { data: events },
      { data: almostContact },
      { data: liveVisitors },
    ] = await Promise.all([
      supabase.from("visitors").select("*", { count: "exact", head: true }),
      supabase
        .from("visitors")
        .select("*", { count: "exact", head: true })
        .gte("first_seen", weekAgo),
      supabase.from("messages").select("*", { count: "exact", head: true }),
      supabase
        .from("messages")
        .select("*", { count: "exact", head: true })
        .eq("status", "new"),
      supabase
        .from("visitors")
        .select("*")
        .order("last_seen", { ascending: false })
        .limit(20),
      supabase
        .from("messages")
        .select("*")
        .order("signal_score", { ascending: false })
        .limit(20),
      supabase
        .from("page_events")
        .select("section, event_type, session_id")
        .eq("event_type", "section_view"),
      supabase
        .from("form_signals")
        .select("*")
        .eq("reached_contact", true),
      supabase
        .from("visitors")
        .select("*")
        .gte("last_seen", fiveMinAgo)
        .order("last_seen", { ascending: false }),
    ]);

    const submittedSessions = new Set(
      (messages ?? []).map((m) => m.session_id).filter(Boolean)
    );

    const almostContacted = (almostContact ?? []).filter(
      (s) => s.session_id && !submittedSessions.has(s.session_id)
    ).length;

    const returningVisitors = (visitors ?? []).filter((v) => v.is_returning).length;

    const journeyStarts = new Set((events ?? []).map((e) => e.session_id)).size || 1;
    const journey = SECTIONS.map((section) => {
      const views = (events ?? []).filter((e) => e.section === section).length;
      return {
        section,
        views,
        rate: Math.round((views / journeyStarts) * 100),
      };
    });

    const cities = (visitors ?? []).reduce<Record<string, number>>((acc, v) => {
      const key = v.city && v.country ? `${v.city}, ${v.country}` : v.country || "Unknown";
      acc[key] = (acc[key] ?? 0) + 1;
      return acc;
    }, {});

    const topCities = Object.entries(cities)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8)
      .map(([label, count]) => ({ label, count }));

    return NextResponse.json({
      stats: {
        totalVisitors: totalVisitors ?? 0,
        weekVisitors: weekVisitors ?? 0,
        totalMessages: totalMessages ?? 0,
        unreadMessages: unreadMessages ?? 0,
        almostContacted,
        returningVisitors,
        liveNow: liveVisitors?.length ?? 0,
      },
      journey,
      topCities,
      recentVisitors: visitors ?? [],
      recentMessages: messages ?? [],
      liveVisitors: liveVisitors ?? [],
    });
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}
