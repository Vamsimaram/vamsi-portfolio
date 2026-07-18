"use client";

import { motion } from "framer-motion";
import { education } from "@/data/content";

/**
 * Education — a credential presented as a single premium panel: the degree in
 * large type, an animated study-timeline that fills from start to completion,
 * and the coursework as staggered chips. Distinct from Lab and About.
 */

const EASE = [0.16, 1, 0.3, 1] as const;
const ACCENT = "#5f7fa8";

export function Education() {
  return (
    <section id="education" className="frame scroll-mt-24 py-32">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: EASE }}
        className="mb-14"
      >
        <span className="overline">Education</span>
        <h2 className="title-section mt-4" style={{ maxWidth: "22ch" }}>
          The theory underneath the systems.
        </h2>
      </motion.div>

      <div className="flex flex-col gap-6">
        {education.map((e) => (
          <motion.div
            key={e.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: EASE }}
            className="relative overflow-hidden rounded-2xl p-8 md:p-12"
            style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
          >
            {/* accent glow */}
            <div
              aria-hidden
              className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full"
              style={{ background: `radial-gradient(closest-side, ${ACCENT}22, transparent 70%)` }}
            />

            <div className="relative grid gap-10 md:grid-cols-12 md:gap-12">
              {/* left — degree + timeline */}
              <div className="md:col-span-7">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em]" style={{ color: ACCENT }}>
                  {e.school}
                </span>
                <h3
                  className="mt-4 font-display"
                  style={{ fontSize: "clamp(2rem, 4.6vw, 3.4rem)", lineHeight: 1.02, letterSpacing: "-0.03em" }}
                >
                  {e.degree}
                </h3>
                {e.location && (
                  <p className="mt-2 text-[15px]" style={{ color: "var(--text-dim)" }}>
                    {e.location}
                  </p>
                )}

                {/* study timeline */}
                {e.start && e.end && (
                  <div className="mt-10 max-w-md">
                    <div className="flex items-center justify-between font-mono text-[11px]" style={{ color: "var(--text-faint)" }}>
                      <span>{e.start}</span>
                      <span>{e.end}</span>
                    </div>
                    <div className="relative mt-2 h-[2px] rounded-full" style={{ background: "var(--border-hi)" }}>
                      <motion.div
                        initial={{ width: "0%" }}
                        whileInView={{ width: "100%" }}
                        viewport={{ once: true, amount: 0.6 }}
                        transition={{ duration: 1.3, ease: EASE, delay: 0.2 }}
                        className="absolute inset-y-0 left-0 rounded-full"
                        style={{ background: ACCENT }}
                      />
                      <motion.span
                        initial={{ scale: 0, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        viewport={{ once: true, amount: 0.6 }}
                        transition={{ duration: 0.4, ease: EASE, delay: 1.4 }}
                        className="absolute right-0 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full"
                        style={{ background: ACCENT, boxShadow: `0 0 0 4px ${ACCENT}33` }}
                      />
                    </div>
                    {e.status && (
                      <motion.span
                        initial={{ opacity: 0, y: 6 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.6 }}
                        transition={{ duration: 0.5, ease: EASE, delay: 1.5 }}
                        className="mt-4 inline-flex items-center gap-2 rounded-full px-3 py-1 text-[12px] font-medium"
                        style={{ background: `${ACCENT}1f`, color: ACCENT, border: `1px solid ${ACCENT}55` }}
                      >
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                          <path d="M20 6 9 17l-5-5" />
                        </svg>
                        {e.status}
                      </motion.span>
                    )}
                  </div>
                )}
              </div>

              {/* right — coursework chips */}
              {e.coursework && e.coursework.length > 0 && (
                <div className="md:col-span-5">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em]" style={{ color: "var(--text-faint)" }}>
                    Coursework
                  </span>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {e.coursework.map((c, i) => (
                      <motion.span
                        key={c}
                        initial={{ opacity: 0, y: 8 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{ duration: 0.4, ease: EASE, delay: 0.3 + i * 0.06 }}
                        className="pill"
                        style={{ cursor: "default" }}
                      >
                        {c}
                      </motion.span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
