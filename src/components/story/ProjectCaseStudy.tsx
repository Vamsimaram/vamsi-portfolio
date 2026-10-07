"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import type { Story } from "@/data/content";
import { GenerativeCover } from "@/components/browse/GenerativeCover";
import { InteractiveArchitecture } from "./InteractiveArchitecture";
import { startLenis, stopLenis } from "@/lib/lenis";

/**
 * ProjectCaseStudy — the documentary view for one story.
 *
 * Opens by expanding the card's cover (shared layoutId) into a cinematic hero,
 * then unfolds the full case study: overview, the problem, an interactive
 * architecture diagram, expandable engineering chapters, and a descriptive
 * tech stack. Esc or the close control returns to the browse.
 */

const EASE = [0.16, 1, 0.3, 1] as const;

export function ProjectCaseStudy({
  story,
  onClose,
  initialSection,
}: {
  story: Story;
  onClose: () => void;
  initialSection?: string;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (scrollRef.current) scrollRef.current.scrollTop = 0;
        onClose();
      }
    };
    window.addEventListener("keydown", onKey);

    // Pause the global smooth-scroll so the overlay's own scroll container
    // owns the wheel; lock the page behind it.
    stopLenis();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    // Start the overlay at the top every open (scroll restoration).
    const node = scrollRef.current;
    if (node) node.scrollTop = 0;

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      startLenis();
    };
  }, [onClose]);

  useEffect(() => {
    if (!initialSection) return;
    const t = window.setTimeout(() => {
      scrollRef.current
        ?.querySelector(`#case-${initialSection}`)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 750);
    return () => window.clearTimeout(t);
  }, [initialSection]);

  const problem = story.problem;
  // Only shipped stories carry headline results; concepts don't.
  const results: readonly { value: string; label: string }[] =
    (story as { results?: readonly { value: string; label: string }[] }).results ?? [];

  // Reset the overlay to the top before closing so the shared-element morph
  // back to the card always starts from an on-screen position (otherwise,
  // closing after scrolling makes the hero fly in from off-screen).
  const close = () => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
    onClose();
  };

  return (
    <motion.div
      className="fixed inset-0 z-[1000]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: EASE }}
    >
      {/* dimmed backdrop */}
      <motion.div
        className="absolute inset-0"
        style={{ background: "rgba(6,6,8,0.7)" }}
        onClick={close}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
      />

      {/* sheet — no transform of its own; the layoutId hero carries the motion */}
      <div
        ref={scrollRef}
        data-lenis-prevent
        className="absolute inset-0 overflow-y-auto overscroll-contain"
        style={{ background: "var(--bg)" }}
      >
        {/* close */}
        <button
          type="button"
          onClick={close}
          className="fixed right-5 top-5 z-[1010] flex h-11 w-11 items-center justify-center rounded-full ceramic"
          data-cursor="Close"
          aria-label="Close case study"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>

        {/* HERO */}
        <div className="relative">
          <motion.div
            layoutId={`story-cover-${story.id}`}
            transition={{ duration: 0.6, ease: EASE }}
            className="relative w-full overflow-hidden"
            style={{ height: "min(76vh, 720px)" }}
          >
            <GenerativeCover id={story.id} accent={story.accent} variant={story.cover} className="h-full w-full" animate />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(10,10,12,0.35) 0%, transparent 40%, rgba(10,10,12,0.6) 78%, var(--bg) 100%)",
              }}
            />
          </motion.div>

          {/* hero text */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.35 }}
            className="frame absolute inset-x-0 bottom-0 pb-12"
          >
            <div className="flex flex-wrap items-center gap-2">
              {story.kind === "concept" && (
                <span className="pill" style={{ borderColor: "var(--border-copper)" }}>
                  <span
                    className="inline-block h-1.5 w-1.5 rounded-full"
                    style={{ background: "transparent", border: `1px solid ${story.accent}` }}
                  />
                  {story.state}
                </span>
              )}
              {story.domains.map((d) => (
                <span key={d} className="pill" style={{ color: "var(--text-dim)" }}>
                  {d}
                </span>
              ))}
            </div>
            <h1 className="title-hero mt-5" style={{ fontSize: "clamp(2.6rem, 7vw, 6rem)" }}>
              {story.title}
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed" style={{ color: "var(--text-dim)" }}>
              {story.logline}
            </p>
            <div className="mt-5 flex items-center gap-3 font-mono text-xs" style={{ color: "var(--text-faint)" }}>
              <span>{story.role}</span>
              <span>·</span>
              <span>{story.duration}</span>
            </div>
          </motion.div>
        </div>

        {/* BODY */}
        <div className="frame-tight pb-40 pt-20">
          {/* RESULTS — headline numbers, tagged with where they came from */}
          {results.length > 0 && (
            <div className="mb-20 grid grid-cols-2 gap-3 md:grid-cols-4">
              {results.map((r) => (
                <div
                  key={`${r.value}-${r.label}`}
                  className="rounded-2xl p-5"
                  style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
                >
                  <div
                    className="font-display"
                    style={{ fontSize: "clamp(1.6rem, 3.4vw, 2.4rem)", lineHeight: 1, letterSpacing: "-0.03em", color: story.accent }}
                  >
                    {r.value}
                  </div>
                  <div className="mt-2 text-[12px] leading-snug" style={{ color: "var(--text-dim)" }}>
                    {r.label}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* THE PROBLEM */}
          <Section label="01 — The Problem" title="Why this needed to exist">
            <div className="grid gap-8 md:grid-cols-2">
              <ProblemBlock k="Business problem" v={problem.business} />
              <ProblemBlock k="Technical constraints" v={problem.constraints} />
              <ProblemBlock k="Why the naive approach failed" v={problem.whyExistingFailed} />
              <ProblemBlock k="What had to be true" v={problem.goal} accent={story.accent} />
            </div>
          </Section>

          {/* ARCHITECTURE */}
          <div id="case-architecture">
            <Section label="02 — Architecture" title="How a request moves through it">
              <InteractiveArchitecture arch={story.architecture} accent={story.accent} />
            </Section>
          </div>

          {/* ENGINEERING DECISIONS */}
          <Section label="03 — Engineering Decisions" title="The choices that made it hold">
            <Chapters chapters={story.chapters} accent={story.accent} />
          </Section>

          {/* TECH STACK */}
          <Section label="04 — Building blocks" title="How it holds together">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {story.stack.map((s) => (
                <div
                  key={s.name}
                  className="rounded-2xl p-6"
                  style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
                >
                  <h4 className="font-display text-[19px]" style={{ letterSpacing: "-0.02em" }}>
                    {s.name}
                  </h4>
                  <p className="mt-2 text-[13.5px] leading-relaxed" style={{ color: "var(--text-dim)" }}>
                    {s.role}
                  </p>
                </div>
              ))}
            </div>
          </Section>

          {/* footer */}
          <div className="mt-24 flex items-center justify-between border-t pt-8" style={{ borderColor: "var(--border)" }}>
            <button type="button" onClick={close} className="ghost-btn" data-cursor="Back">
              ← Back to browse
            </button>
            {story.kind === "concept" && (
              <span className="font-mono text-xs" style={{ color: "var(--text-faint)" }}>
                {story.state}
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ---------- helpers ---------- */

function Section({ label, title, children }: { label: string; title: string; children: React.ReactNode }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, ease: EASE }}
      className="mb-24"
    >
      <div className="mb-8">
        <span className="overline">{label}</span>
        <h2 className="title-section mt-3">{title}</h2>
      </div>
      {children}
    </motion.section>
  );
}

function ProblemBlock({ k, v, accent }: { k: string; v: string; accent?: string }) {
  return (
    <div className="border-l pl-5" style={{ borderColor: accent ?? "var(--border-hi)" }}>
      <div className="font-mono text-[10px] uppercase tracking-[0.16em]" style={{ color: accent ?? "var(--text-faint)" }}>
        {k}
      </div>
      <p className="mt-2 text-[15px] leading-relaxed" style={{ color: "var(--text-dim)" }}>
        {v}
      </p>
    </div>
  );
}

function Chapters({
  chapters,
  accent,
}: {
  chapters: Story["chapters"];
  accent: string;
}) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="flex flex-col">
      {chapters.map((c, i) => {
        const isOpen = open === i;
        return (
          <div key={c.title} className="border-t" style={{ borderColor: "var(--border)" }}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-4 py-6 text-left"
              data-cursor={isOpen ? "Collapse" : "Expand"}
            >
              <span className="flex items-baseline gap-4">
                <span className="font-mono text-[12px]" style={{ color: accent }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-display text-[22px] md:text-[26px]" style={{ letterSpacing: "-0.02em" }}>
                  {c.title}
                </span>
              </span>
              <span
                className="grid h-8 w-8 shrink-0 place-items-center rounded-full transition-transform duration-400"
                style={{
                  border: "1px solid var(--border-hi)",
                  transform: isOpen ? "rotate(45deg)" : "rotate(0)",
                }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </span>
            </button>
            <motion.div
              initial={false}
              animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="overflow-hidden"
            >
              <p className="max-w-2xl pb-8 text-[16px] leading-relaxed" style={{ color: "var(--text-dim)" }}>
                {c.body}
              </p>
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}
