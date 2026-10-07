"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { seasons } from "@/data/content";

/**
 * Experience — a career as seasons of a documentary. Each company is a season;
 * opening it reveals the headline numbers, the problems it solved, and the
 * technologies behind them.
 */

const EASE = [0.16, 1, 0.3, 1] as const;

export function Experience() {
  const [open, setOpen] = useState<string | null>(seasons[0]?.id ?? null);

  return (
    <section id="experience" className="frame scroll-mt-24 py-32">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: EASE }}
        className="mb-14"
      >
        <span className="overline">Experience</span>
        <h2 className="title-section mt-4" style={{ maxWidth: "20ch" }}>
          Two seasons of building things that had to stay up.
        </h2>
      </motion.div>

      <div className="flex flex-col">
        {seasons.map((s) => {
          const isOpen = open === s.id;
          return (
            <div key={s.id} className="border-t" style={{ borderColor: "var(--border)" }}>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : s.id)}
                className="grid w-full grid-cols-12 items-center gap-4 py-8 text-left"
                data-cursor={isOpen ? "Collapse" : "View details"}
              >
                <span className="col-span-2 font-mono text-sm" style={{ color: s.accent }}>
                  {s.season}
                </span>
                <span className="col-span-10 md:col-span-6">
                  <span className="font-display text-[28px] md:text-[38px]" style={{ letterSpacing: "-0.03em" }}>
                    {s.company}
                  </span>
                  <span className="mt-1 block text-[13px]" style={{ color: "var(--text-dim)" }}>
                    {s.logline}
                  </span>
                </span>
                <span className="col-span-8 hidden font-mono text-xs md:col-span-3 md:block" style={{ color: "var(--text-faint)" }}>
                  {s.role}
                  <br />
                  {s.period}
                </span>
                <span className="col-span-2 flex justify-end md:col-span-1">
                  <span
                    className="grid h-9 w-9 place-items-center rounded-full transition-transform duration-400"
                    style={{ border: "1px solid var(--border-hi)", transform: isOpen ? "rotate(45deg)" : "rotate(0)" }}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.5, ease: EASE }}
                    className="overflow-hidden"
                  >
                    <div className="pb-12 pt-1">
                      {/* high-level architectural summary */}
                      <p className="max-w-3xl text-[16px] leading-relaxed" style={{ color: "var(--text-dim)" }}>
                        {s.summary}
                      </p>

                      {/* headline numbers */}
                      <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
                        {s.stats.map((st) => (
                          <div
                            key={st.label}
                            className="rounded-2xl p-5"
                            style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
                          >
                            <div
                              className="font-display"
                              style={{ fontSize: "30px", lineHeight: 1, letterSpacing: "-0.03em", color: s.accent }}
                            >
                              {st.value}
                            </div>
                            <div className="mt-2 text-[12px] leading-snug" style={{ color: "var(--text-dim)" }}>
                              {st.label}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* problem → solution pairs */}
                      <div className="mt-8 grid gap-4 md:grid-cols-2">
                        {s.focus.map((f, i) => (
                          <div
                            key={i}
                            className="rounded-2xl p-6"
                            style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
                          >
                            <span className="font-mono text-[11px]" style={{ color: s.accent }}>
                              {String(i + 1).padStart(2, "0")}
                            </span>
                            <div className="mt-4">
                              <div className="font-mono text-[9.5px] uppercase tracking-[0.16em]" style={{ color: "var(--text-faint)" }}>
                                Problem
                              </div>
                              <p className="mt-1.5 text-[14px] leading-relaxed" style={{ color: "var(--text)" }}>
                                {f.problem}
                              </p>
                            </div>
                            <div className="mt-4 border-t pt-4" style={{ borderColor: "var(--border)" }}>
                              <div className="font-mono text-[9.5px] uppercase tracking-[0.16em]" style={{ color: s.accent }}>
                                Solution
                              </div>
                              <p className="mt-1.5 text-[14px] leading-relaxed" style={{ color: "var(--text-dim)" }}>
                                {f.solution}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* technologies */}
                      <div className="mt-8 flex flex-wrap gap-2">
                        {s.stack.map((t) => (
                          <span key={t} className="pill">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
