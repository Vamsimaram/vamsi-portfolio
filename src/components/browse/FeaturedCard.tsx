"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import type { Story } from "@/data/content";
import { GenerativeCover } from "./GenerativeCover";

/**
 * FeaturedCard — the large editorial hero tile at the top of the browse.
 * Cover on one side, story framing on the other. Shares the cover's layoutId
 * with the case study for the expand.
 */

const EASE = [0.16, 1, 0.3, 1] as const;

export function FeaturedCard({
  story,
  onOpen,
}: {
  story: Story;
  onOpen: (id: string, opts?: { section?: string }) => void;
}) {
  const [hover, setHover] = useState(false);
  const concept = story.kind === "concept";

  return (
    <motion.article
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onClick={() => onOpen(story.id)}
      className="group grid cursor-pointer overflow-hidden rounded-3xl md:grid-cols-2"
      style={{
        border: "1px solid var(--border)",
        background: "var(--surface)",
        boxShadow: hover ? "var(--shadow-hover)" : "var(--shadow-card)",
        transition: "box-shadow 0.5s var(--ease)",
      }}
      data-cursor="Open case study"
    >
      {/* cover */}
      <motion.div
        layoutId={`story-cover-${story.id}`}
        transition={{ duration: 0.6, ease: EASE }}
        className="relative overflow-hidden"
        style={{ minHeight: 300 }}
      >
        <div
          className="absolute inset-0"
          style={{ transform: hover ? "scale(1.05)" : "scale(1)", transition: "transform 1.2s var(--ease)" }}
        >
          <GenerativeCover id={story.id} accent={story.accent} variant={story.cover} className="h-full w-full" animate />
        </div>
        <div
          className="absolute inset-0 md:hidden"
          style={{ background: "linear-gradient(180deg, transparent 40%, rgba(10,10,12,0.9) 100%)" }}
        />
      </motion.div>

      {/* content */}
      <div className="flex flex-col justify-center gap-5 p-8 md:p-12">
        <div className="flex items-center gap-2">
          <span className="overline">Featured</span>
          {concept && (
            <span className="pill" style={{ borderColor: "var(--border-copper)" }}>
              <span
                className="inline-block h-1.5 w-1.5 rounded-full"
                style={{ background: "transparent", border: `1px solid ${story.accent}` }}
              />
              Concept
            </span>
          )}
        </div>

        <h3 className="font-display" style={{ fontSize: "clamp(2rem, 3.4vw, 3.2rem)", lineHeight: 1, letterSpacing: "-0.035em" }}>
          {story.title}
        </h3>

        <p className="max-w-md text-[15.5px] leading-relaxed" style={{ color: "var(--text-dim)" }}>
          {story.logline}
        </p>

        <div className="flex items-center gap-2.5 font-mono text-[11px]" style={{ color: "var(--text-faint)" }}>
          <span>{story.role}</span>
          <span>·</span>
          <span>{story.duration}</span>
        </div>

        <div className="mt-2 flex flex-wrap gap-2">
          <span
            className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-semibold"
            style={{ background: "var(--text)", color: "#141416" }}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M8 5.14v13.72a1 1 0 0 0 1.54.84l10.28-6.86a1 1 0 0 0 0-1.68L9.54 4.3A1 1 0 0 0 8 5.14z" />
            </svg>
            Open case study
          </span>
          {story.domains.map((d) => (
            <span key={d} className="pill" style={{ color: "var(--text-dim)" }}>
              {d}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}
