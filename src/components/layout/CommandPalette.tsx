"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { stories, seasons, domains, siteConfig } from "@/data/content";
import { startLenis, stopLenis } from "@/lib/lenis";

/**
 * CommandPalette (⌘K) — instant search across stories, experience, domains,
 * and contact. Opening a story dispatches `story:open`; the browse listens.
 */

const EASE = [0.16, 1, 0.3, 1] as const;

type Item = {
  id: string;
  label: string;
  hint?: string;
  group: string;
  keywords?: string;
  run: () => void;
};

const scrollTo = (id: string) =>
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
const openStory = (id: string) =>
  window.dispatchEvent(new CustomEvent("story:open", { detail: { id } }));

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [idx, setIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    const onToggle = () => setOpen((o) => !o);
    window.addEventListener("keydown", onKey);
    window.addEventListener("command-palette:toggle", onToggle);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("command-palette:toggle", onToggle);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    setQuery("");
    setIdx(0);
    const t = window.setTimeout(() => inputRef.current?.focus(), 30);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    stopLenis();
    return () => {
      window.clearTimeout(t);
      document.body.style.overflow = prev;
      startLenis();
    };
  }, [open]);

  const close = () => setOpen(false);

  const items = useMemo<Item[]>(() => {
    const list: Item[] = [];
    stories.forEach((s) =>
      list.push({
        id: `story-${s.id}`,
        label: s.title,
        hint: s.duration,
        group: "Case Studies",
        keywords: `${s.subtitle} ${s.duration} ${s.domains.join(" ")}`,
        run: () => {
          close();
          openStory(s.id);
        },
      })
    );
    seasons.forEach((se) =>
      list.push({
        id: `exp-${se.id}`,
        label: `${se.company} — ${se.role}`,
        hint: se.period,
        group: "Experience",
        keywords: `${se.summary} ${se.focus.map((f) => f.problem).join(" ")}`,
        run: () => {
          close();
          scrollTo("experience");
        },
      })
    );
    domains.forEach((d) =>
      list.push({
        id: `domain-${d.id}`,
        label: d.label,
        hint: "Filter case studies",
        group: "Domains",
        keywords: d.blurb,
        run: () => {
          close();
          window.dispatchEvent(new CustomEvent("domain:filter", { detail: { id: d.id } }));
          scrollTo("stories");
        },
      })
    );
    list.push({
      id: "contact-email",
      label: "Copy email address",
      hint: siteConfig.email,
      group: "Contact",
      keywords: "reach mail hire",
      run: () => {
        navigator.clipboard?.writeText(siteConfig.email).catch(() => {});
        close();
      },
    });
    const socials = siteConfig.socials as {
      linkedin?: string;
      leetcode?: string;
      github?: string;
    };
    if (socials.linkedin) {
      list.push({
        id: "ext-linkedin",
        label: "Open LinkedIn",
        hint: "linkedin.com",
        group: "Links",
        keywords: "profile connect",
        run: () => {
          window.open(socials.linkedin, "_blank", "noopener,noreferrer");
          close();
        },
      });
    }
    if (socials.leetcode) {
      list.push({
        id: "ext-leetcode",
        label: "Open LeetCode",
        hint: "leetcode.com",
        group: "Links",
        keywords: "problems algorithms dsa",
        run: () => {
          window.open(socials.leetcode, "_blank", "noopener,noreferrer");
          close();
        },
      });
    }
    list.push({
      id: "nav-about",
      label: "About — how I work",
      group: "Navigate",
      run: () => {
        close();
        scrollTo("about");
      },
    });
    list.push({
      id: "open-terminal",
      label: "Open terminal",
      hint: "press `",
      group: "Navigate",
      keywords: "cli shell console command line",
      run: () => {
        close();
        window.dispatchEvent(new Event("terminal:toggle"));
      },
    });
    return list;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((it) =>
      `${it.label} ${it.hint ?? ""} ${it.keywords ?? ""}`.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => setIdx(0), [query]);

  const onKeyInner = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setIdx((i) => Math.min(filtered.length - 1, i + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIdx((i) => Math.max(0, i - 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      filtered[idx]?.run();
    }
  };

  const groups = useMemo(() => {
    const map = new Map<string, Item[]>();
    filtered.forEach((it) => {
      const a = map.get(it.group) ?? [];
      a.push(it);
      map.set(it.group, a);
    });
    return Array.from(map.entries());
  }, [filtered]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[1200] flex items-start justify-center px-4 pt-[14vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={close}
        >
          <div
            aria-hidden
            className="absolute inset-0"
            style={{ background: "rgba(6,6,8,0.6)", backdropFilter: "blur(6px)" }}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.24, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
            className="ceramic relative w-full max-w-xl overflow-hidden"
            style={{ borderRadius: 18 }}
          >
            <div className="flex items-center gap-3 border-b px-4 py-3.5" style={{ borderColor: "var(--border)" }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text-dim)" strokeWidth="2" strokeLinecap="round" aria-hidden>
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onKeyInner}
                placeholder="Search case studies, experience, domains…"
                className="flex-1 bg-transparent text-[15px] text-text placeholder:text-text-faint focus:outline-none"
                aria-label="Search"
              />
              <kbd className="rounded px-1.5 py-0.5 font-mono text-[10px]" style={{ background: "var(--surface-hi)", color: "var(--text-dim)" }}>
                esc
              </kbd>
            </div>

            <div className="max-h-[52vh] overflow-y-auto p-2">
              {groups.length === 0 ? (
                <div className="px-4 py-10 text-center text-sm" style={{ color: "var(--text-faint)" }}>
                  Nothing matches “{query}”
                </div>
              ) : (
                groups.map(([group, gItems]) => (
                  <div key={group} className="mb-1">
                    <div className="px-3 pb-1 pt-2 font-mono text-[10px] uppercase tracking-[0.16em]" style={{ color: "var(--text-faint)" }}>
                      {group}
                    </div>
                    {gItems.map((it) => {
                      const active = filtered.indexOf(it) === idx;
                      return (
                        <button
                          key={it.id}
                          type="button"
                          onClick={it.run}
                          onMouseEnter={() => setIdx(filtered.indexOf(it))}
                          className="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left"
                          style={{ background: active ? "rgba(243,238,228,0.07)" : "transparent" }}
                        >
                          <span className="text-[14px] font-medium text-text">{it.label}</span>
                          {it.hint && (
                            <span className="truncate font-mono text-[11px]" style={{ color: "var(--text-faint)", maxWidth: "45%" }}>
                              {it.hint}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                ))
              )}
            </div>

            <div className="flex items-center justify-between border-t px-4 py-2 text-[11px]" style={{ borderColor: "var(--border)", color: "var(--text-faint)" }}>
              <span className="flex items-center gap-2">
                <kbd className="rounded px-1.5 py-0.5 font-mono" style={{ background: "var(--surface-hi)" }}>↑↓</kbd>
                navigate
                <kbd className="rounded px-1.5 py-0.5 font-mono" style={{ background: "var(--surface-hi)" }}>↵</kbd>
                open
              </span>
              <span className="font-mono">{siteConfig.shortName}</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
