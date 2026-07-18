"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type DashboardData = {
  stats: {
    totalVisitors: number;
    weekVisitors: number;
    totalMessages: number;
    unreadMessages: number;
    almostContacted: number;
    returningVisitors: number;
    liveNow: number;
  };
  journey: { section: string; views: number; rate: number }[];
  topCities: { label: string; count: number }[];
  recentVisitors: Array<{
    id: string;
    city: string | null;
    country: string | null;
    device_type: string | null;
    referrer: string | null;
    last_seen: string;
    is_returning: boolean;
  }>;
  recentMessages: Array<{
    id: string;
    name: string;
    email: string;
    message: string;
    signal_score: number;
    signal_label: string;
    status: string;
    visitor_context: Record<string, unknown>;
    created_at: string;
  }>;
  liveVisitors: Array<{
    city: string | null;
    country: string | null;
    last_seen: string;
  }>;
};

const sectionLabels: Record<string, string> = {
  hero: "Intro",
  timeline: "Work",
  projects: "Projects",
  "system-map": "Skills",
  education: "Education",
  contact: "Contact",
};

const signalColors: Record<string, string> = {
  hot: "bg-emerald-100 text-emerald-800",
  warm: "bg-amber-100 text-amber-800",
  cold: "bg-slate-100 text-slate-700",
  noise: "bg-red-100 text-red-700",
};

export default function AdminDashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    const res = await fetch("/api/admin/stats");
    if (res.ok) setData(await res.json());
    setLoading(false);
  };

  useEffect(() => {
    load();
    const interval = setInterval(load, 30000);
    return () => clearInterval(interval);
  }, []);

  const updateMessageStatus = async (id: string, status: string) => {
    await fetch("/api/admin/messages", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    load();
  };

  const logout = async () => {
    await fetch("/api/admin/login", { method: "DELETE" });
    window.location.href = "/admin/login";
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-sm text-text-secondary">
        Loading dashboard...
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center text-sm text-text-secondary">
        Could not load dashboard.
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 md:py-14">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
        <div>
          <p className="text-[10px] tracking-[0.4em] uppercase text-text-secondary mb-3">
            Admin
          </p>
          <h1 className="font-display text-4xl md:text-5xl tracking-[-0.03em]">
            Portfolio pulse
          </h1>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/" className="text-xs tracking-wide uppercase text-text-secondary hover:text-text-primary">
            View site
          </Link>
          <button
            type="button"
            onClick={logout}
            className="text-xs tracking-wide uppercase border border-border px-4 py-2 hover:bg-white"
          >
            Log out
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {[
          { label: "Total visitors", value: data.stats.totalVisitors },
          { label: "This week", value: data.stats.weekVisitors },
          { label: "Messages", value: data.stats.totalMessages },
          { label: "Live now", value: data.stats.liveNow },
        ].map((item) => (
          <div key={item.label} className="border border-border bg-white p-5">
            <p className="text-[10px] tracking-[0.2em] uppercase text-text-secondary mb-2">
              {item.label}
            </p>
            <p className="font-display text-3xl">{item.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-10">
        <div className="border border-border bg-white p-5">
          <p className="text-[10px] tracking-[0.2em] uppercase text-text-secondary mb-3">
            Almost contacted
          </p>
          <p className="font-display text-3xl mb-2">{data.stats.almostContacted}</p>
          <p className="text-xs text-text-secondary">
            Opened the form but didn&apos;t submit.
          </p>
        </div>
        <div className="border border-border bg-white p-5">
          <p className="text-[10px] tracking-[0.2em] uppercase text-text-secondary mb-3">
            Return visitors
          </p>
          <p className="font-display text-3xl mb-2">{data.stats.returningVisitors}</p>
          <p className="text-xs text-text-secondary">
            Came back — often stronger interest.
          </p>
        </div>
        <div className="border border-border bg-white p-5">
          <p className="text-[10px] tracking-[0.2em] uppercase text-text-secondary mb-3">
            Unread inbox
          </p>
          <p className="font-display text-3xl mb-2">{data.stats.unreadMessages}</p>
          <p className="text-xs text-text-secondary">New messages waiting.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-10">
        <section className="border border-border bg-white p-6">
          <h2 className="font-display text-2xl mb-6">Journey map</h2>
          <div className="space-y-4">
            {data.journey.map((step) => (
              <div key={step.section}>
                <div className="flex justify-between text-sm mb-2">
                  <span>{sectionLabels[step.section] ?? step.section}</span>
                  <span className="text-text-secondary">{step.rate}%</span>
                </div>
                <div className="h-2 bg-bg-secondary overflow-hidden">
                  <div
                    className="h-full bg-text-primary/70 transition-all duration-500"
                    style={{ width: `${step.rate}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="border border-border bg-white p-6">
          <h2 className="font-display text-2xl mb-6">Top locations</h2>
          <div className="space-y-3">
            {data.topCities.length === 0 ? (
              <p className="text-sm text-text-secondary">No location data yet.</p>
            ) : (
              data.topCities.map((city) => (
                <div key={city.label} className="flex justify-between text-sm">
                  <span>{city.label}</span>
                  <span className="text-text-secondary">{city.count}</span>
                </div>
              ))
            )}
          </div>

          {data.liveVisitors.length > 0 && (
            <div className="mt-8 pt-6 border-t border-border">
              <p className="text-[10px] tracking-[0.2em] uppercase text-text-secondary mb-3">
                Live presence
              </p>
              {data.liveVisitors.map((v, i) => (
                <p key={i} className="text-sm text-text-primary">
                  {v.city || v.country || "Unknown location"} — active recently
                </p>
              ))}
            </div>
          )}
        </section>
      </div>

      <section className="border border-border bg-white p-6 mb-10">
        <h2 className="font-display text-2xl mb-6">Signal inbox</h2>
        <div className="space-y-6">
          {data.recentMessages.length === 0 ? (
            <p className="text-sm text-text-secondary">No messages yet.</p>
          ) : (
            data.recentMessages.map((msg) => {
              const ctx = msg.visitor_context as {
                sectionsViewed?: string[];
                sectionDwellMs?: Record<string, number>;
                visitor?: { city?: string; country?: string; referrer?: string };
              };

              return (
                <article key={msg.id} className="border border-border p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                    <div>
                      <p className="font-medium">{msg.name}</p>
                      <p className="text-sm text-text-secondary">{msg.email}</p>
                    </div>
                    <span
                      className={`text-[10px] tracking-wider uppercase px-2 py-1 ${signalColors[msg.signal_label] ?? signalColors.warm}`}
                    >
                      {msg.signal_label} · {msg.signal_score}
                    </span>
                  </div>

                  <p className="text-sm leading-relaxed mb-4">{msg.message}</p>

                  {ctx?.sectionsViewed && ctx.sectionsViewed.length > 0 && (
                    <div className="text-xs text-text-secondary mb-4 space-y-1">
                      <p>
                        Read:{" "}
                        {ctx.sectionsViewed
                          .map((s) => sectionLabels[s] ?? s)
                          .join(" → ")}
                      </p>
                      {ctx.visitor?.city && (
                        <p>
                          From: {ctx.visitor.city}
                          {ctx.visitor.country ? `, ${ctx.visitor.country}` : ""}
                        </p>
                      )}
                      {ctx.visitor?.referrer && (
                        <p>Referrer: {ctx.visitor.referrer}</p>
                      )}
                    </div>
                  )}

                  <div className="flex flex-wrap gap-2">
                    {["new", "replied", "interview", "closed"].map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => updateMessageStatus(msg.id, s)}
                        className={`text-[10px] tracking-wider uppercase px-3 py-1 border ${
                          msg.status === s
                            ? "border-text-primary bg-text-primary text-white"
                            : "border-border hover:bg-bg-secondary"
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                    <a
                      href={`mailto:${msg.email}?subject=Re: Portfolio message`}
                      className="text-[10px] tracking-wider uppercase px-3 py-1 border border-border hover:bg-bg-secondary"
                    >
                      Reply
                    </a>
                  </div>
                </article>
              );
            })
          )}
        </div>
      </section>

      <section className="border border-border bg-white p-6">
        <h2 className="font-display text-2xl mb-6">Recent visitors</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-text-secondary border-b border-border">
                <th className="pb-3 pr-4">Location</th>
                <th className="pb-3 pr-4">Device</th>
                <th className="pb-3 pr-4">Returning</th>
                <th className="pb-3">Last seen</th>
              </tr>
            </thead>
            <tbody>
              {data.recentVisitors.map((v) => (
                <tr key={v.id} className="border-b border-border/60">
                  <td className="py-3 pr-4">
                    {v.city || v.country || "Unknown"}
                  </td>
                  <td className="py-3 pr-4">{v.device_type || "—"}</td>
                  <td className="py-3 pr-4">{v.is_returning ? "Yes" : "No"}</td>
                  <td className="py-3">
                    {new Date(v.last_seen).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
