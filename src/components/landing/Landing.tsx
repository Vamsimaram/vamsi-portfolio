"use client";

import { motion } from "framer-motion";
import { landing } from "@/data/content";

/**
 * Landing — the cinematic entry.
 *
 * Loads into an almost-empty dark field, then the title reveals one word at
 * a time (each rising upward while gaining opacity), followed by the name, a
 * one-line intro, and a single premium Play control. Play hands off to the
 * browse experience via `onEnter`.
 */

const EASE = [0.16, 1, 0.3, 1] as const;
const WORD_STEP = 0.28;

export function Landing({ onEnter }: { onEnter: () => void }) {
  const lines = landing.titleLines;
  const titleDone = 0.4 + lines.length * WORD_STEP;

  return (
    <motion.div
      className="fixed inset-0 z-[800] flex flex-col justify-between overflow-hidden"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, filter: "blur(12px)", scale: 1.03 }}
      transition={{ duration: 0.8, ease: EASE }}
    >
      {/* top meta strip */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 1 }}
        className="frame flex items-center justify-between pt-8"
      >
        <span className="overline">{landing.metaLeft}</span>
        <span className="overline hidden md:block" style={{ color: "var(--text-faint)" }}>
          {landing.metaRight}
        </span>
      </motion.div>

      {/* center title block — asymmetric editorial lockup */}
      <div className="frame flex flex-1 flex-col justify-center">
        <div className="grid grid-cols-1 items-end gap-x-10 gap-y-10 lg:grid-cols-12">
          {/* greeting + name */}
          <div className="col-span-1 lg:col-span-8">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.3 }}
              className="mb-4 font-mono text-sm uppercase tracking-[0.24em]"
              style={{ color: "var(--copper)" }}
            >
              {landing.greeting}
            </motion.p>

            <h1
              className="font-display"
              style={{
                fontSize: "clamp(3.4rem, 10vw, 8rem)",
                lineHeight: 0.94,
                letterSpacing: "-0.045em",
                fontWeight: 600,
              }}
            >
              {lines.map((line, i) => {
                const isLast = i === lines.length - 1;
                return (
                  <span key={line} className="block overflow-hidden" style={{ whiteSpace: "nowrap" }}>
                    <motion.span
                      className="block"
                      initial={{ y: "115%" }}
                      animate={{ y: "0%" }}
                      transition={{ duration: 1, ease: EASE, delay: 0.5 + i * WORD_STEP }}
                      style={{ color: "var(--text)" }}
                    >
                      {isLast ? (
                        <>
                          {line.replace(/\.$/, "")}
                          <span style={{ color: "var(--copper)" }}>.</span>
                        </>
                      ) : (
                        line
                      )}
                    </motion.span>
                  </span>
                );
              })}
            </h1>
          </div>

          {/* right rail — the one-line intro, seated on the name's baseline */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: titleDone + 0.15 }}
            className="col-span-1 lg:col-span-4 lg:pb-3"
          >
            <p className="max-w-sm text-[16px] leading-relaxed" style={{ color: "var(--text-dim)" }}>
              {landing.intro}
            </p>
          </motion.div>
        </div>

        {/* play control */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: titleDone + 0.4 }}
          className="mt-14 flex items-center gap-4"
        >
          <button type="button" onClick={onEnter} className="play-btn" data-cursor="Enter">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M8 5.14v13.72a1 1 0 0 0 1.54.84l10.28-6.86a1 1 0 0 0 0-1.68L9.54 4.3A1 1 0 0 0 8 5.14z" />
            </svg>
            {landing.playLabel}
          </button>
          <span className="text-sm" style={{ color: "var(--text-faint)" }}>
            or press{" "}
            <kbd
              className="rounded px-1.5 py-0.5 font-mono text-[11px]"
              style={{ background: "var(--surface-hi)", color: "var(--text-dim)" }}
            >
              ↵
            </kbd>
          </span>
        </motion.div>
      </div>

      {/* bottom hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: titleDone + 0.9, duration: 1 }}
        className="frame flex items-center justify-between pb-8"
      >
        <span className="text-xs" style={{ color: "var(--text-faint)" }}>
          Software Engineer
        </span>
        <span className="text-xs" style={{ color: "var(--text-faint)" }}>
          Available for engineering work
        </span>
      </motion.div>
    </motion.div>
  );
}
