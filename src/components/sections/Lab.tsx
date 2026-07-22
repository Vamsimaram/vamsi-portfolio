"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { labItems } from "@/data/content";
import { LabModal } from "@/components/lab/LabModal";

/**
 * Lab — a grid of engineering experiments. "Interactive" cards open a real
 * in-browser demo (rate limiter, backoff, cache); "Concept" / "Case study"
 * cards open the matching case study. Honest badges — nothing fakes live infra.
 */

const EASE = [0.16, 1, 0.3, 1] as const;

const ICONS: Record<string, React.ReactNode> = {
  gauge: (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 14a2 2 0 1 0 2-2" /><path d="M12 3a9 9 0 0 0-9 9 9 9 0 0 0 3 6.7" /><path d="M21 12a9 9 0 0 0-9-9" /><path d="M18 18.7A9 9 0 0 0 21 12" /><path d="m14 12 4-4" />
    </svg>
  ),
  retry: (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12a9 9 0 1 1-3-6.7L21 8" /><path d="M21 3v5h-5" />
    </svg>
  ),
  database: (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="12" cy="5" rx="8" ry="3" /><path d="M4 5v14a8 3 0 0 0 16 0V5" /><path d="M4 12a8 3 0 0 0 16 0" />
    </svg>
  ),
  shield: (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" />
    </svg>
  ),
  broadcast: (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="2" /><path d="M16.24 7.76a6 6 0 0 1 0 8.49M7.76 16.24a6 6 0 0 1 0-8.49M19.07 4.93a10 10 0 0 1 0 14.14M4.93 19.07a10 10 0 0 1 0-14.14" />
    </svg>
  ),
  search: (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" />
    </svg>
  ),
  ring: (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" /><circle cx="12" cy="3" r="1.4" fill="currentColor" /><circle cx="20" cy="15" r="1.4" fill="currentColor" /><circle cx="6" cy="19" r="1.4" fill="currentColor" />
    </svg>
  ),
  balance: (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3v18" /><path d="M3 8h18" /><path d="M3 8l-2 5a3 3 0 0 0 6 0z" /><path d="M21 8l-2 5a3 3 0 0 0 6 0z" />
    </svg>
  ),
};

const openStory = (id: string) =>
  window.dispatchEvent(new CustomEvent("story:open", { detail: { id } }));

export function Lab() {
  const [openDemo, setOpenDemo] = useState<string | null>(null);

  return (
    <section id="lab" className="frame scroll-mt-24 py-32">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: EASE }}
        className="mb-4"
      >
        <span className="overline">The Lab</span>
        <h2 className="title-section mt-4" style={{ maxWidth: "20ch" }}>
          Experiments you can actually run.
        </h2>
      </motion.div>
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
        className="mb-12 max-w-2xl text-[15px] leading-relaxed"
        style={{ color: "var(--text-dim)" }}
      >
        Small, honest demos of the patterns behind the work — a token-bucket
        limiter, exponential backoff, a cache — running right here in your
        browser. Plus the deeper case studies they come from.
      </motion.p>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {labItems.map((item, i) => (
          <motion.button
            key={item.id}
            type="button"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: EASE, delay: (i % 3) * 0.06 }}
            onClick={() => (item.kind === "demo" ? setOpenDemo(item.id) : openStory(item.id))}
            data-cursor={item.kind === "demo" ? "Run demo" : "Open"}
            className="group relative flex flex-col overflow-hidden rounded-2xl p-6 text-left transition-all duration-400"
            style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "var(--border-hi)";
              e.currentTarget.style.transform = "translateY(-3px)";
              e.currentTarget.style.boxShadow = "var(--shadow-card)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "var(--border)";
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            {/* accent glow on hover */}
            <span
              aria-hidden
              className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              style={{ background: `radial-gradient(closest-side, ${item.accent}2b, transparent 70%)` }}
            />

            <div className="flex items-start justify-between">
              <span
                className="grid h-11 w-11 place-items-center rounded-xl transition-colors duration-300"
                style={{ background: `${item.accent}1a`, color: item.accent }}
              >
                {ICONS[item.icon]}
              </span>
              <span
                className="rounded-full px-2 py-0.5 font-mono text-[9.5px] tracking-[0.1em]"
                style={{
                  border: "1px solid var(--border-hi)",
                  color: item.badge === "INTERACTIVE" ? item.accent : "var(--text-faint)",
                }}
              >
                {item.badge}
              </span>
            </div>

            <h3 className="mt-8 font-display text-[20px]" style={{ letterSpacing: "-0.02em" }}>
              {item.title}
            </h3>
            <p className="mt-1 text-[13.5px]" style={{ color: "var(--text-dim)" }}>
              {item.subtitle}
            </p>

            {/* run/open affordance */}
            <span
              className="mt-5 flex items-center gap-1.5 font-mono text-[11px] transition-colors"
              style={{ color: "var(--text-faint)" }}
            >
              {item.kind === "demo" ? "Run demo" : "Open case study"}
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="transition-transform duration-300 group-hover:translate-x-0.5"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </span>
          </motion.button>
        ))}
      </div>

      <LabModal openId={openDemo} onClose={() => setOpenDemo(null)} />
    </section>
  );
}
