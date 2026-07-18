"use client";

import { useEffect, useRef } from "react";

const SESSION_KEY = "vm_session";

function getSessionId() {
  let id = localStorage.getItem(SESSION_KEY);
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem(SESSION_KEY, id);
  }
  return id;
}

async function track(
  section: string,
  eventType: string,
  durationMs = 0,
  metadata?: Record<string, string>
) {
  try {
    await fetch("/api/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        sessionId: getSessionId(),
        section,
        eventType,
        durationMs,
        metadata,
      }),
      keepalive: true,
    });
  } catch {
    // Silent fail — analytics should never break the site.
  }
}

export function SiteTracker() {
  const dwellRef = useRef<{ section: string; started: number } | null>(null);

  useEffect(() => {
    track("hero", "session_start");

    const sections = [
      "hero",
      "timeline",
      "projects",
      "system-map",
      "education",
      "contact",
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const section = entry.target.id;
          if (!section) return;

          if (entry.isIntersecting && entry.intersectionRatio >= 0.35) {
            if (dwellRef.current && dwellRef.current.section !== section) {
              const elapsed = Date.now() - dwellRef.current.started;
              track(dwellRef.current.section, "section_dwell", elapsed);
            }

            dwellRef.current = { section, started: Date.now() };
            track(section, "section_view");

            if (section === "contact") {
              track("contact", "contact_view");
            }
          }
        });
      },
      { threshold: [0.35, 0.5] }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    const onFocus = (e: FocusEvent) => {
      const target = e.target as HTMLElement;
      if (!target?.id) return;
      if (["name", "email", "message"].includes(target.id)) {
        track("contact", "form_focus", 0, { field: target.id });
      }
    };

    document.addEventListener("focusin", onFocus);

    return () => {
      observer.disconnect();
      document.removeEventListener("focusin", onFocus);
      if (dwellRef.current) {
        const elapsed = Date.now() - dwellRef.current.started;
        track(dwellRef.current.section, "section_dwell", elapsed);
      }
    };
  }, []);

  return null;
}
