"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

/**
 * RecruiterProgress — a sticky reading indicator for Recruiter Mode.
 * Shows scroll progress, a checklist of sections the recruiter has viewed,
 * and an Exit control. Sections are tracked by id via IntersectionObserver.
 */

const STEPS = [
  { id: "rec-experience", label: "Experience" },
  { id: "rec-projects", label: "Projects" },
  { id: "rec-contact", label: "Contact" },
] as const;

export function RecruiterProgress({ onExit }: { onExit: () => void }) {
  const [progress, setProgress] = useState(0);
  const [viewed, setViewed] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, h.scrollTop / max)) : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const io = new IntersectionObserver(
      (entries) => {
        setViewed((prev) => {
          const next = { ...prev };
          entries.forEach((e) => {
            if (e.isIntersecting) next[e.target.id] = true;
          });
          return next;
        });
      },
      { threshold: 0.35 }
    );
    STEPS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) io.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
      className="ceramic fixed bottom-5 left-1/2 z-[720] flex -translate-x-1/2 items-center gap-4 rounded-full px-3 py-2"
      style={{ maxWidth: "calc(100vw - 24px)" }}
    >
      {/* progress ring */}
      <div className="relative h-8 w-8 shrink-0">
        <svg viewBox="0 0 36 36" className="h-8 w-8 -rotate-90">
          <circle cx="18" cy="18" r="15" fill="none" stroke="var(--border-hi)" strokeWidth="3" />
          <circle
            cx="18"
            cy="18"
            r="15"
            fill="none"
            stroke="var(--copper)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray={2 * Math.PI * 15}
            strokeDashoffset={2 * Math.PI * 15 * (1 - progress)}
            style={{ transition: "stroke-dashoffset 0.2s linear" }}
          />
        </svg>
        <span className="absolute inset-0 grid place-items-center font-mono text-[9px]" style={{ color: "var(--text-dim)" }}>
          {Math.round(progress * 100)}
        </span>
      </div>

      {/* checklist */}
      <div className="hidden items-center gap-3 sm:flex">
        {STEPS.map((s) => {
          const done = viewed[s.id];
          return (
            <span key={s.id} className="flex items-center gap-1.5 text-[12px]" style={{ color: done ? "var(--text)" : "var(--text-faint)" }}>
              <span
                className="grid h-4 w-4 place-items-center rounded-full text-[9px]"
                style={{
                  background: done ? "var(--emerald)" : "transparent",
                  border: done ? "none" : "1px solid var(--border-hi)",
                  color: "#0c0c0e",
                }}
              >
                {done ? "✓" : ""}
              </span>
              {s.label}
            </span>
          );
        })}
      </div>

      <span className="mx-1 hidden h-5 w-px sm:block" style={{ background: "var(--border-hi)" }} />

      <button
        type="button"
        onClick={onExit}
        className="shrink-0 rounded-full px-3 py-1.5 text-[12px] font-medium"
        style={{ background: "rgba(243,238,228,0.08)", color: "var(--text)", border: "1px solid var(--border-hi)" }}
        data-cursor="Exit"
      >
        Exit
      </button>
    </motion.div>
  );
}
