"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { navItems } from "@/data/content";

/**
 * TopNav — floating, near-invisible at first, settling onto a frosted-ceramic
 * surface as the browse scrolls. The active section is marked by a pill that
 * slides beneath it (shared layoutId). Hover lifts an item 2px — no scaling.
 */

const EASE = [0.16, 1, 0.3, 1] as const;

export function TopNav({
  recruiter = false,
  onToggleRecruiter,
}: {
  recruiter?: boolean;
  onToggleRecruiter?: () => void;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const ids = navItems.map((n) => n.id);
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      // Empty by default so nothing is highlighted while at the top (home).
      let current = "";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) {
          current = id;
        }
      }
      setActive(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const openSearch = () => window.dispatchEvent(new Event("command-palette:toggle"));

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
      className="fixed inset-x-0 top-0 z-[700] flex justify-center px-4"
      style={{ paddingTop: scrolled ? 12 : 20, transition: "padding-top 0.5s var(--ease)" }}
    >
      <nav
        className={scrolled ? "ceramic" : ""}
        style={{
          display: "flex",
          alignItems: "center",
          gap: 4,
          borderRadius: 9999,
          padding: scrolled ? "7px 8px 7px 18px" : "7px 8px",
          transition: "padding 0.5s var(--ease), background-color 0.5s var(--ease)",
          border: scrolled ? undefined : "1px solid transparent",
        }}
      >
        {/* wordmark */}
        <button
          type="button"
          onClick={() => go("home")}
          className="mr-2 flex items-center gap-2 pr-2"
          data-cursor="Home"
          aria-label="Home"
        >
          <span
            className="grid h-6 min-w-6 place-items-center rounded-full px-1.5 text-[9.5px] font-bold tracking-tight"
            style={{ background: "var(--copper)", color: "#141416" }}
          >
            VKM
          </span>
        </button>

        {/* nav items with sliding indicator (hidden in recruiter mode) */}
        <div className="hidden items-center gap-1 md:flex" style={{ display: recruiter ? "none" : undefined }}>
          {navItems.map((n) => {
            const isActive = active === n.id;
            return (
              <button
                key={n.id}
                type="button"
                onClick={() => go(n.id)}
                className="relative px-3.5 py-1.5 text-[13.5px] font-medium transition-transform duration-300"
                style={{
                  color: isActive ? "var(--text)" : "var(--text-dim)",
                  transform: "translateY(0)",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-2px)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 -z-10 rounded-full"
                    style={{ background: "rgba(243,238,228,0.08)" }}
                    transition={{ type: "spring", stiffness: 400, damping: 34 }}
                  />
                )}
                {n.label}
              </button>
            );
          })}
        </div>

        {/* right actions */}
        <div className="ml-1 flex items-center gap-1.5">
          {!recruiter && (
            <button
              type="button"
              onClick={openSearch}
              className="flex items-center gap-2 rounded-full px-3 py-1.5 text-[13px] transition-colors"
              style={{ color: "var(--text-dim)" }}
              data-cursor="Search"
              aria-label="Search (Command K)"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              <kbd
                className="hidden rounded px-1.5 py-0.5 font-mono text-[10px] md:inline"
                style={{ background: "var(--surface-hi)" }}
              >
                ⌘K
              </kbd>
            </button>
          )}

          {!recruiter && (
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event("terminal:toggle"))}
              className="hidden items-center gap-1.5 rounded-full px-2.5 py-1.5 font-mono text-[12px] transition-colors sm:flex"
              style={{ color: "var(--text-dim)" }}
              data-cursor="Terminal"
              aria-label="Open terminal (backtick key)"
              title="Terminal — press ` "
            >
              <span style={{ color: "var(--copper)" }}>❯</span>
              <span className="hidden md:inline">_</span>
            </button>
          )}

          {/* Recruiter Mode toggle */}
          <button
            type="button"
            onClick={onToggleRecruiter}
            className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] font-medium transition-colors"
            style={{
              background: recruiter ? "var(--copper)" : "rgba(243,238,228,0.06)",
              color: recruiter ? "#141416" : "var(--text)",
              border: `1px solid ${recruiter ? "var(--copper)" : "var(--border-hi)"}`,
            }}
            data-cursor={recruiter ? "Exit recruiter mode" : "Recruiter mode"}
            aria-pressed={recruiter}
          >
            {recruiter && (
              <span className="inline-block h-1.5 w-1.5 rounded-full" style={{ background: "#141416" }} aria-hidden />
            )}
            Recruiter Mode
          </button>

          {!recruiter && (
            <button
              type="button"
              onClick={() => go("contact")}
              className="hidden rounded-full px-4 py-1.5 text-[13px] font-semibold sm:block"
              style={{ background: "var(--text)", color: "#141416" }}
              data-cursor="Get in touch"
            >
              Contact
            </button>
          )}
        </div>
      </nav>
    </motion.header>
  );
}
