"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { stories, domains, type DomainId } from "@/data/content";
import { ProjectCard } from "./ProjectCard";
import { FeaturedCard } from "./FeaturedCard";

/**
 * Browse — the streaming home. When unfiltered it shows curated, non-overlapping
 * rows (Featured → Recently shipped → Concepts & explorations) so every story
 * renders exactly once and the shared-element layoutId stays unique. Choosing a
 * domain collapses to a single filtered row.
 */

const EASE = [0.16, 1, 0.3, 1] as const;

export function Browse({
  onOpenStory,
}: {
  onOpenStory: (id: string, opts?: { section?: string }) => void;
}) {
  const [active, setActive] = useState<DomainId | "all">("all");

  useEffect(() => {
    const onFilter = (e: Event) => {
      const id = (e as CustomEvent<{ id: DomainId }>).detail?.id;
      if (id) {
        setActive(id);
        document.getElementById("stories")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };
    window.addEventListener("domain:filter", onFilter);
    return () => window.removeEventListener("domain:filter", onFilter);
  }, []);

  const hero = stories.find((s) => s.hero) ?? stories[0];
  const shipped = stories.filter((s) => s.kind === "shipped" && s.id !== hero.id);
  const concepts = stories.filter((s) => s.kind === "concept");
  const filtered = useMemo(
    () => (active === "all" ? [] : stories.filter((s) => s.domains.includes(active))),
    [active]
  );

  return (
    <div id="home" className="relative pt-28">
      {/* browse header */}
      <div className="frame mb-12 pt-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <span className="overline">The catalogue</span>
          <h2 className="font-display mt-4" style={{ fontSize: "clamp(2.2rem, 5.4vw, 4.4rem)", lineHeight: 0.98, letterSpacing: "-0.04em" }}>
            Engineering case studies,
            <br />
            <span style={{ color: "var(--text-dim)" }}>browse like films.</span>
          </h2>
          <p className="mt-6 max-w-xl text-[16px] leading-relaxed" style={{ color: "var(--text-dim)" }}>
            Each project is a full case study — the problem, the architecture, and the
            decisions that made it hold. Shipped work and system-design concepts,
            clearly marked.
          </p>
        </motion.div>
      </div>

      {/* Featured hero */}
      <div className="frame mb-16">
        <FeaturedCard story={hero} onOpen={onOpenStory} />
      </div>

      {/* Filter bar + rows */}
      <div id="stories" className="scroll-mt-28">
        <div className="frame mb-8 flex flex-wrap items-center justify-between gap-4">
          <h3 className="font-display text-[26px]" style={{ letterSpacing: "-0.02em" }}>
            {active === "all" ? "Browse the catalogue" : domains.find((d) => d.id === active)?.label}
          </h3>
          <div className="flex flex-wrap gap-2">
            <FilterChip label="All" active={active === "all"} onClick={() => setActive("all")} />
            {domains.map((d) => (
              <FilterChip key={d.id} label={d.label} active={active === d.id} onClick={() => setActive(d.id)} />
            ))}
          </div>
        </div>

        {active === "all" ? (
          <>
            {/* Recently shipped — ranked, Top-N style */}
            <RowHeader title="Recently shipped" hint="Real work" />
            <div className="row-scroll pb-8">
              {shipped.map((s, i) => (
                <div
                  key={s.id}
                  className="relative flex items-end"
                  style={{ paddingLeft: "clamp(46px, 6vw, 104px)" }}
                >
                  <span className="rank-number absolute bottom-8 left-0">{i + 1}</span>
                  <div className="relative z-10">
                    <ProjectCard story={s} onOpen={onOpenStory} width={440} />
                  </div>
                </div>
              ))}
            </div>

            {/* Concepts & explorations */}
            <div className="frame mb-5 mt-8 flex items-baseline gap-4">
              <h3 className="font-display text-[26px]" style={{ letterSpacing: "-0.02em" }}>
                Concepts &amp; explorations
              </h3>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em]" style={{ color: "var(--copper)" }}>
                System design
              </span>
            </div>
            <div className="frame mb-6">
              <p className="max-w-xl text-[13.5px] leading-relaxed" style={{ color: "var(--text-faint)" }}>
                How I&apos;d approach classic problems — designs and explorations, not shipped products.
                Marked as concepts so nothing here pretends to be more than it is.
              </p>
            </div>
            <div className="row-scroll pb-6">
              {concepts.map((s) => (
                <ProjectCard key={s.id} story={s} onOpen={onOpenStory} width={440} />
              ))}
            </div>
          </>
        ) : (
          <>
            <div className="frame mb-6">
              <p className="max-w-lg text-[14px] leading-relaxed" style={{ color: "var(--text-dim)" }}>
                {domains.find((d) => d.id === active)?.blurb}
              </p>
            </div>
            <motion.div layout className="row-scroll pb-6">
              {filtered.map((s) => (
                <ProjectCard key={s.id} story={s} onOpen={onOpenStory} width={460} />
              ))}
              {filtered.length === 0 && (
                <div className="frame py-10 text-sm" style={{ color: "var(--text-faint)" }}>
                  No stories in this domain yet.
                </div>
              )}
            </motion.div>
          </>
        )}
      </div>
    </div>
  );
}

function RowHeader({ title, hint }: { title: string; hint?: string }) {
  return (
    <div className="frame mb-5 flex items-baseline gap-4">
      <h3 className="font-display text-[26px]" style={{ letterSpacing: "-0.02em" }}>
        {title}
      </h3>
      {hint && (
        <span className="font-mono text-[11px] uppercase tracking-[0.16em]" style={{ color: "var(--copper)" }}>
          {hint}
        </span>
      )}
    </div>
  );
}

function FilterChip({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="rounded-full px-3.5 py-1.5 text-[12.5px] font-medium transition-colors duration-300"
      style={{
        background: active ? "var(--text)" : "rgba(243,238,228,0.05)",
        color: active ? "#141416" : "var(--text-dim)",
        border: "1px solid var(--border-hi)",
      }}
    >
      {label}
    </button>
  );
}
