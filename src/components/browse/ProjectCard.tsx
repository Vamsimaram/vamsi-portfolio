"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import type { Story } from "@/data/content";
import { GenerativeCover } from "./GenerativeCover";

/**
 * ProjectCard — a landscape story tile.
 *
 * At rest: cover art, title overlapping the image, quiet supporting line.
 * On hover: the cover zooms gently, a gradient deepens, and the story reveals
 * itself progressively — problem, then solution, then impact — followed by
 * quick actions. Depth increases; the card never scales dramatically.
 *
 * The cover shares a `layoutId` with the case-study hero for the expand.
 */

const EASE = [0.16, 1, 0.3, 1] as const;

export function ProjectCard({
  story,
  onOpen,
  width = 460,
  layout = "landscape",
}: {
  story: Story;
  onOpen: (id: string, opts?: { section?: string }) => void;
  width?: number;
  layout?: "landscape" | "portrait";
}) {
  const [hover, setHover] = useState(false);
  const concept = story.kind === "concept";

  const reveals = [
    { label: "Problem", text: story.problemLine },
    { label: "Solution", text: story.solutionLine },
    { label: "Impact", text: story.impactLine },
  ];

  return (
    <motion.article
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onClick={() => onOpen(story.id)}
      className="group relative cursor-pointer overflow-hidden rounded-2xl"
      style={{
        width,
        border: "1px solid var(--border)",
        boxShadow: hover ? "var(--shadow-hover)" : "var(--shadow-card)",
        transition: "box-shadow 0.5s var(--ease)",
      }}
      data-cursor="Open case study"
    >
      {/* cover */}
      <motion.div
        layoutId={`story-cover-${story.id}`}
        transition={{ duration: 0.6, ease: EASE }}
        className="relative w-full overflow-hidden"
        style={{ aspectRatio: layout === "portrait" ? "4 / 5" : "16 / 9" }}
      >
        <div
          className="absolute inset-0"
          style={{
            transform: hover ? "scale(1.06)" : "scale(1)",
            transition: "transform 1.2s var(--ease)",
          }}
        >
          <GenerativeCover id={story.id} accent={story.accent} variant={story.cover} className="h-full w-full" animate={hover} />
        </div>

        {/* gradient that deepens on hover */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, transparent 30%, rgba(10,10,12,0.55) 72%, rgba(10,10,12,0.95) 100%)",
            opacity: hover ? 1 : 0.75,
            transition: "opacity 0.6s var(--ease)",
          }}
        />

        {/* concept badge only — shipped work carries no status pill */}
        {concept && (
          <div className="absolute left-4 top-4 flex items-center gap-2">
            <span className="pill" style={{ borderColor: "var(--border-copper)" }}>
              <span
                className="inline-block h-1.5 w-1.5 rounded-full"
                style={{ background: "transparent", border: `1px solid ${story.accent}` }}
              />
              Concept
            </span>
          </div>
        )}

        {/* domains, top-right */}
        <div className="absolute right-4 top-4 hidden gap-1.5 sm:flex">
          {story.domains.slice(0, 1).map((d) => (
            <span key={d} className="pill" style={{ color: "var(--text-dim)" }}>
              {d}
            </span>
          ))}
        </div>
      </motion.div>

      {/* content — overlaps image slightly */}
      <div className="relative -mt-12 px-5 pb-5">
        <h3
          className="font-display text-[26px] leading-none"
          style={{ letterSpacing: "-0.03em" }}
        >
          {story.title}
        </h3>
        <p className="mt-2 text-[13px]" style={{ color: "var(--text-dim)" }}>
          {story.subtitle}
        </p>

        <div className="mt-3 flex items-center gap-2.5 font-mono text-[11px]" style={{ color: "var(--text-faint)" }}>
          <span>{story.role}</span>
          <span>·</span>
          <span>{story.duration}</span>
        </div>

        {/* progressive reveal */}
        <div
          className="grid transition-all duration-500"
          style={{
            gridTemplateRows: hover ? "1fr" : "0fr",
            opacity: hover ? 1 : 0,
            marginTop: hover ? 16 : 0,
          }}
        >
          <div className="overflow-hidden">
            <div className="flex flex-col gap-2.5 border-t pt-4" style={{ borderColor: "var(--border)" }}>
              {reveals.map((r, i) => (
                <motion.div
                  key={r.label}
                  initial={false}
                  animate={{ opacity: hover ? 1 : 0, y: hover ? 0 : 8 }}
                  transition={{ duration: 0.5, ease: EASE, delay: hover ? 0.06 * i : 0 }}
                  className="flex gap-3"
                >
                  <span
                    className="mt-0.5 w-14 shrink-0 font-mono text-[9px] uppercase tracking-[0.12em]"
                    style={{ color: story.accent }}
                  >
                    {r.label}
                  </span>
                  <span className="text-[12.5px] leading-snug" style={{ color: "var(--text-dim)" }}>
                    {r.text}
                  </span>
                </motion.div>
              ))}

              {/* quick actions */}
              <div className="mt-2 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpen(story.id);
                  }}
                  className="rounded-full px-3.5 py-1.5 text-[12px] font-semibold"
                  style={{ background: "var(--text)", color: "#141416" }}
                >
                  Open case study
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpen(story.id, { section: "architecture" });
                  }}
                  className="rounded-full px-3.5 py-1.5 text-[12px] font-medium"
                  style={{ background: "rgba(243,238,228,0.08)", color: "var(--text)", border: "1px solid var(--border-hi)" }}
                >
                  Architecture
                </button>
                {story.links.source && (
                  <a
                    href={story.links.source}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="rounded-full px-3.5 py-1.5 text-[12px] font-medium"
                    style={{ background: "rgba(243,238,228,0.08)", color: "var(--text)", border: "1px solid var(--border-hi)" }}
                  >
                    Source
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
