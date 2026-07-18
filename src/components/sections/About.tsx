"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { about } from "@/data/content";

/**
 * About — a short statement, then an interactive "principles" explorer:
 * a numbered list on the left drives a large, animated display panel on the
 * right. Hover or tap a principle to bring it forward. Each carries its own
 * accent so the section feels alive rather than a wall of text.
 */

const EASE = [0.16, 1, 0.3, 1] as const;
const ACCENTS = ["#c66a3c", "#5f7fa8", "#5c9a7c", "#8a6cc4", "#b8503f"];

export function About() {
  const [active, setActive] = useState(0);
  const current = about.principles[active];
  const accent = ACCENTS[active % ACCENTS.length];

  return (
    <section id="about" className="frame scroll-mt-24 py-32">
      {/* header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: EASE }}
        className="mb-14 max-w-4xl"
      >
        <span className="overline">{about.overline}</span>
        <h2 className="title-hero mt-5" style={{ fontSize: "clamp(2.2rem, 5.6vw, 4.4rem)" }}>
          {about.title}
        </h2>
      </motion.div>

      {/* statement */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
        className="mb-20 grid max-w-5xl gap-8 md:grid-cols-2 md:gap-12"
      >
        <p className="text-[18px] leading-relaxed" style={{ color: "var(--text)" }}>
          {about.lede}
        </p>
        <p className="text-[16px] leading-relaxed" style={{ color: "var(--text-dim)" }}>
          {about.body}
        </p>
      </motion.div>

      {/* principles explorer */}
      <div className="mb-8 flex items-center gap-3">
        <span className="font-mono text-[11px] uppercase tracking-[0.18em]" style={{ color: "var(--text-dim)" }}>
          How I work
        </span>
        <span className="h-px flex-1" style={{ background: "var(--border)" }} />
        <span className="font-mono text-[11px]" style={{ color: "var(--text-faint)" }}>
          {String(active + 1).padStart(2, "0")} / {String(about.principles.length).padStart(2, "0")}
        </span>
      </div>

      <div className="grid gap-6 md:grid-cols-12 md:gap-10">
        {/* selector list */}
        <div className="md:col-span-5">
          {about.principles.map((p, i) => {
            const on = i === active;
            return (
              <button
                key={p.k}
                type="button"
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                className="group relative flex w-full items-baseline gap-4 border-t py-5 text-left transition-colors"
                style={{ borderColor: "var(--border)" }}
                data-cursor={p.title}
              >
                {on && (
                  <motion.span
                    layoutId="about-active-bar"
                    className="absolute left-0 top-0 h-full w-[2px]"
                    style={{ background: ACCENTS[i % ACCENTS.length] }}
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span
                  className="font-mono text-[12px] transition-colors"
                  style={{ color: on ? ACCENTS[i % ACCENTS.length] : "var(--text-faint)" }}
                >
                  {p.k}
                </span>
                <span
                  className="font-display transition-colors"
                  style={{
                    fontSize: "clamp(1.1rem, 2vw, 1.4rem)",
                    letterSpacing: "-0.02em",
                    color: on ? "var(--text)" : "var(--text-dim)",
                  }}
                >
                  {p.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* display panel */}
        <div className="md:col-span-7">
          <div
            className="relative min-h-[300px] overflow-hidden rounded-2xl p-8 md:p-12"
            style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
          >
            {/* accent glow that shifts per principle */}
            <motion.div
              aria-hidden
              className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 rounded-full"
              animate={{ background: `radial-gradient(closest-side, ${accent}33, transparent 70%)` }}
              transition={{ duration: 0.6, ease: EASE }}
            />
            {/* big watermark number */}
            <div
              aria-hidden
              className="pointer-events-none absolute right-6 top-2 select-none font-display"
              style={{
                fontSize: "clamp(6rem, 12vw, 11rem)",
                lineHeight: 1,
                color: "transparent",
                WebkitTextStroke: `1.5px ${accent}44`,
                fontWeight: 800,
              }}
            >
              {current.k}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={current.k}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4, ease: EASE }}
                className="relative"
              >
                <span
                  className="font-mono text-[11px] uppercase tracking-[0.2em]"
                  style={{ color: accent }}
                >
                  Principle {current.k}
                </span>
                <h3
                  className="mt-4 font-display"
                  style={{ fontSize: "clamp(1.8rem, 3.6vw, 2.8rem)", lineHeight: 1.05, letterSpacing: "-0.03em" }}
                >
                  {current.title}
                </h3>
                <p className="mt-5 max-w-md text-[17px] leading-relaxed" style={{ color: "var(--text-dim)" }}>
                  {current.body}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* progress ticks */}
            <div className="absolute bottom-8 left-8 flex gap-1.5 md:left-12">
              {about.principles.map((p, i) => (
                <span
                  key={p.k}
                  className="h-1 rounded-full transition-all duration-300"
                  style={{
                    width: i === active ? 22 : 8,
                    background: i === active ? accent : "var(--border-hi)",
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
