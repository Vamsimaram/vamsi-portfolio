"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  recruiter,
  metrics,
  seasons,
  stories,
  skillGroups,
  certifications,
  siteConfig,
} from "@/data/content";

/**
 * RecruiterView — the 2-minute executive brief. A compact, scannable transform
 * of the whole portfolio: hero, metrics, expandable experience cards, compact
 * project cards, grouped skills, certifications (if any), and a contact card.
 * Minimal motion, lots of whitespace, no decorative effects.
 */

const EASE = [0.16, 1, 0.3, 1] as const;

const rise = {
  hidden: { opacity: 0, y: 16 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE, delay: 0.04 * i },
  }),
};

export function RecruiterView({
  onExit,
  onOpenStory,
}: {
  onExit: () => void;
  onOpenStory: (id: string) => void;
}) {
  const shipped = stories.filter((s) => s.kind === "shipped");

  return (
    <div className="relative min-h-screen" style={{ background: "var(--bg)" }}>
      <div className="mx-auto max-w-4xl px-5 pb-40 pt-28 sm:px-8">
        {/* badge */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="mb-10 flex flex-wrap items-center justify-between gap-3"
        >
          <span
            className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[12px] font-medium"
            style={{ background: "rgba(198,106,60,0.12)", color: "var(--copper-hi)", border: "1px solid var(--border-copper)" }}
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-60" style={{ background: "var(--copper)" }} />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full" style={{ background: "var(--copper)" }} />
            </span>
            Recruiter Mode Active
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.16em]" style={{ color: "var(--text-faint)" }}>
            Estimated read · 2 minutes
          </span>
        </motion.div>

        {/* HERO */}
        <motion.section variants={rise} initial="hidden" animate="show" custom={0} className="mb-12">
          <h1 className="font-display" style={{ fontSize: "clamp(2.4rem, 6vw, 4rem)", lineHeight: 1, letterSpacing: "-0.04em" }}>
            {siteConfig.name}
          </h1>
          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[12.5px]" style={{ color: "var(--text-dim)" }}>
            <span style={{ color: "var(--copper)" }}>{recruiter.role}</span>
            <span style={{ color: "var(--text-faint)" }}>·</span>
            <span>{recruiter.years} yrs experience</span>
          </div>

          <p className="mt-6 max-w-2xl text-[18px] font-medium leading-snug" style={{ color: "var(--text)" }}>
            {recruiter.headline}
          </p>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed" style={{ color: "var(--text-dim)" }}>
            {recruiter.summary}
          </p>

          {/* core stack */}
          <div className="mt-5 flex flex-wrap gap-2">
            {recruiter.coreStack.map((t) => (
              <span key={t} className="pill">{t}</span>
            ))}
          </div>

          {/* actions */}
          <div className="mt-7">
            <ActionButtons />
          </div>
        </motion.section>

        {/* METRICS */}
        <motion.section
          variants={rise}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          custom={1}
          className="mb-14 grid grid-cols-2 gap-3 sm:grid-cols-4"
        >
          {metrics.map((m) => (
            <div key={m.label} className="rounded-2xl p-5" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
              <div className="font-display" style={{ fontSize: "34px", lineHeight: 1, letterSpacing: "-0.03em" }}>
                {m.value}
              </div>
              <div className="mt-2 text-[12px] leading-tight" style={{ color: "var(--text-dim)" }}>
                {m.label}
              </div>
            </div>
          ))}
        </motion.section>

        {/* EXPERIENCE */}
        <Block id="rec-experience" label="Experience">
          <div className="flex flex-col gap-3">
            {seasons.map((s, i) => (
              <ExperienceCard key={s.id} season={s} index={i} />
            ))}
          </div>
        </Block>

        {/* PROJECTS */}
        <Block id="rec-projects" label="Selected Projects">
          <div className="grid gap-3 sm:grid-cols-2">
            {shipped.map((p, i) => (
              <ProjectCompact key={p.id} project={p} index={i} onOpen={() => onOpenStory(p.id)} />
            ))}
          </div>
        </Block>

        {/* SKILLS */}
        <Block id="rec-skills" label="Skills">
          <div className="grid gap-4 sm:grid-cols-2">
            {skillGroups.map((g) => (
              <div key={g.group} className="rounded-2xl p-5" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
                <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.16em]" style={{ color: "var(--copper)" }}>
                  {g.group}
                </div>
                <div className="flex flex-wrap gap-2">
                  {g.items.map((it) => (
                    <span key={it} className="pill">{it}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Block>

        {/* CERTIFICATIONS (only if present) */}
        {certifications.length > 0 && (
          <Block id="rec-certs" label="Certifications">
            <div className="grid gap-3 sm:grid-cols-2">
              {certifications.map((c) => (
                <div key={c.name} className="rounded-2xl p-5" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
                  <div className="text-[15px] font-semibold">{c.name}</div>
                  <div className="mt-1 text-[13px]" style={{ color: "var(--text-dim)" }}>{c.issuer}</div>
                </div>
              ))}
            </div>
          </Block>
        )}

        {/* CONTACT */}
        <Block id="rec-contact" label="Contact">
          <div className="rounded-2xl p-6 sm:p-8" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
            <h3 className="font-display text-[24px]" style={{ letterSpacing: "-0.02em" }}>
              Let&apos;s talk.
            </h3>
            <p className="mt-2 max-w-md text-[14px] leading-relaxed" style={{ color: "var(--text-dim)" }}>
              Open to infrastructure, platform, and distributed systems roles. The fastest way to reach me is email.
            </p>
            <div className="mt-6">
              <ActionButtons showCopy />
            </div>
          </div>
        </Block>

        {/* exit footer */}
        <div className="mt-16 text-center">
          <button
            type="button"
            onClick={onExit}
            className="text-[13px] font-medium underline-offset-4 hover:underline"
            style={{ color: "var(--text-dim)" }}
            data-cursor="Exit recruiter mode"
          >
            Exit Recruiter Mode — see the full experience
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------- blocks ---------- */

function Block({ id, label, children }: { id: string; label: string; children: React.ReactNode }) {
  return (
    <motion.section
      id={id}
      variants={rise}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
      className="mb-14 scroll-mt-24"
    >
      <div className="mb-5 flex items-center gap-3">
        <h2 className="font-mono text-[12px] uppercase tracking-[0.18em]" style={{ color: "var(--text-dim)" }}>
          {label}
        </h2>
        <span className="h-px flex-1" style={{ background: "var(--border)" }} />
      </div>
      {children}
    </motion.section>
  );
}

function ActionButtons({ showCopy = false }: { showCopy?: boolean }) {
  const [copied, setCopied] = useState(false);
  const socials = siteConfig.socials as {
    github?: string;
    linkedin?: string;
    leetcode?: string;
  };
  const resume = siteConfig.resumeUrl;

  const copy = () => {
    navigator.clipboard?.writeText(siteConfig.email).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1400);
    });
  };

  return (
    <div className="flex flex-wrap gap-2.5">
      {resume && (
        <a href={resume} target="_blank" rel="noopener noreferrer" className="rec-btn-primary" data-cursor="Download">
          <IconDownload /> Résumé
        </a>
      )}
      <a href={`mailto:${siteConfig.email}`} className="rec-btn-primary" data-cursor="Email">
        <IconMail /> Email
      </a>
      {socials.linkedin && (
        <a href={socials.linkedin} target="_blank" rel="noopener noreferrer" className="rec-btn-ghost">
          LinkedIn
        </a>
      )}
      {socials.leetcode && (
        <a href={socials.leetcode} target="_blank" rel="noopener noreferrer" className="rec-btn-ghost">
          LeetCode
        </a>
      )}
      {socials.github && (
        <a href={socials.github} target="_blank" rel="noopener noreferrer" className="rec-btn-ghost">
          GitHub
        </a>
      )}
      {showCopy && (
        <button type="button" onClick={copy} className="rec-btn-ghost" data-cursor="Copy">
          {copied ? "Copied ✓" : "Copy email"}
        </button>
      )}
    </div>
  );
}

function ExperienceCard({ season, index }: { season: (typeof seasons)[number]; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      variants={rise}
      custom={index}
      className="rounded-2xl p-5 sm:p-6"
      style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div className="flex items-baseline gap-3">
          <h3 className="font-display text-[20px]" style={{ letterSpacing: "-0.02em" }}>
            {season.company}
          </h3>
          <span className="text-[13px]" style={{ color: "var(--copper)" }}>{season.role}</span>
        </div>
        <span className="font-mono text-[11px]" style={{ color: "var(--text-faint)" }}>{season.period}</span>
      </div>

      <ul className="mt-4 flex flex-col gap-2">
        {season.achievements.slice(0, 4).map((a) => (
          <li key={a} className="flex gap-2.5 text-[13.5px] leading-snug" style={{ color: "var(--text-dim)" }}>
            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full" style={{ background: season.accent }} />
            {a}
          </li>
        ))}
      </ul>

      <motion.div
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.4, ease: EASE }}
        className="overflow-hidden"
      >
        <div className="mt-4 flex flex-col gap-4 border-t pt-4" style={{ borderColor: "var(--border)" }}>
          <ul className="flex flex-col gap-2">
            {season.achievements.slice(4).map((a) => (
              <li key={a} className="flex gap-2.5 text-[13.5px] leading-snug" style={{ color: "var(--text-dim)" }}>
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full" style={{ background: season.accent }} />
                {a}
              </li>
            ))}
          </ul>
          <p className="text-[13px] leading-relaxed" style={{ color: "var(--text-dim)" }}>
            {season.summary}
          </p>
          {season.focus.map((f, i) => (
            <div key={i}>
              <div className="text-[13px] font-semibold" style={{ color: "var(--text)" }}>{f.problem}</div>
              <div className="mt-0.5 text-[12.5px] leading-snug" style={{ color: "var(--text-dim)" }}>{f.solution}</div>
            </div>
          ))}
        </div>
      </motion.div>

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="mt-4 text-[12px] font-medium"
        style={{ color: "var(--copper-hi)" }}
        data-cursor={open ? "Less" : "More"}
      >
        {open ? "View less ↑" : "View more ↓"}
      </button>
    </motion.div>
  );
}

function ProjectCompact({
  project,
  index,
  onOpen,
}: {
  project: (typeof stories)[number];
  index: number;
  onOpen: () => void;
}) {
  return (
    <motion.div
      variants={rise}
      custom={index}
      className="flex flex-col rounded-2xl p-5"
      style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-display text-[19px] leading-tight" style={{ letterSpacing: "-0.02em" }}>
          {project.title}
        </h3>
        {project.kind === "concept" && (
          <span className="pill shrink-0" style={{ borderColor: "var(--border-copper)" }}>
            <span
              className="inline-block h-1.5 w-1.5 rounded-full"
              style={{ background: "transparent", border: `1px solid ${project.accent}` }}
            />
            Concept
          </span>
        )}
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {project.stack.map((t) => (
          <span key={t.name} className="pill">{t.name}</span>
        ))}
      </div>

      <div className="mt-4 space-y-2">
        <div>
          <span className="font-mono text-[9px] uppercase tracking-[0.14em]" style={{ color: "var(--text-faint)" }}>Problem</span>
          <p className="text-[13px] leading-snug" style={{ color: "var(--text-dim)" }}>{project.problemLine}</p>
        </div>
        <div>
          <span className="font-mono text-[9px] uppercase tracking-[0.14em]" style={{ color: project.accent }}>Result</span>
          <p className="text-[13px] leading-snug" style={{ color: "var(--text-dim)" }}>{project.impactLine}</p>
        </div>
      </div>

      <div className="mt-auto flex flex-wrap gap-2 pt-5">
        <button type="button" onClick={onOpen} className="rec-btn-primary" data-cursor="Open">
          Open details
        </button>
        {project.links.source && (
          <a href={project.links.source} target="_blank" rel="noopener noreferrer" className="rec-btn-ghost" onClick={(e) => e.stopPropagation()}>
            GitHub
          </a>
        )}
        {project.links.demo && (
          <a href={project.links.demo} target="_blank" rel="noopener noreferrer" className="rec-btn-ghost" onClick={(e) => e.stopPropagation()}>
            Live
          </a>
        )}
      </div>
    </motion.div>
  );
}

/* ---------- icons ---------- */
function IconMail() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}
function IconDownload() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M12 3v12m0 0 4-4m-4 4-4-4" />
      <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
    </svg>
  );
}
