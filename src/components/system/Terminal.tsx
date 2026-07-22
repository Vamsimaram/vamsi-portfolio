"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { siteConfig, recruiter, seasons, stories, skillGroups, labItems } from "@/data/content";
import { startLenis, stopLenis } from "@/lib/lenis";

/**
 * Terminal — a real, keyboard-driven CLI for the portfolio. Open with the
 * backtick key (`) or the terminal button. Commands actually navigate the
 * site and print real content. History (↑/↓), tab-completion, and a handful
 * of easter eggs. Rendered through a portal so it escapes any transformed
 * ancestor.
 */

const EASE = [0.16, 1, 0.3, 1] as const;
const PROMPT = "guest@vkm ~ %";

type Line = { id: number; kind: "in" | "out"; text: string };

const scrollToSection = (id: string) =>
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
const openStory = (id: string) =>
  window.dispatchEvent(new CustomEvent("story:open", { detail: { id } }));

const SECTIONS = ["home", "stories", "experience", "education", "lab", "about", "contact"];

export function Terminal() {
  const [open, setOpen] = useState(false);
  const [lines, setLines] = useState<Line[]>([]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState(-1);
  const idRef = useRef(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  // command registry
  const commands = useMemo(() => buildCommands(() => setLines([]), () => setOpen(false)), []);
  const names = useMemo(() => Object.keys(commands), [commands]);

  const print = (text: string, kind: "in" | "out" = "out") => {
    idRef.current += 1;
    setLines((l) => [...l, { id: idRef.current, kind, text }]);
  };

  const run = (raw: string) => {
    const cmd = raw.trim();
    print(`${PROMPT} ${cmd}`, "in");
    if (!cmd) return;
    setHistory((h) => [cmd, ...h].slice(0, 50));
    setHistIdx(-1);

    const [name, ...args] = cmd.split(/\s+/);
    const fn = commands[name.toLowerCase()];
    if (!fn) {
      print(`command not found: ${name}. type 'help' for options.`);
      return;
    }
    const out = fn(args);
    if (out) print(out);
  };

  // open/close + hotkeys
  useEffect(() => {
    const isTyping = (t: EventTarget | null) =>
      t instanceof HTMLElement && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "`" && !e.metaKey && !e.ctrlKey && !isTyping(e.target)) {
        e.preventDefault();
        setOpen((o) => !o);
      } else if (e.key === "Escape" && open) {
        setOpen(false);
      }
    };
    const onToggle = () => setOpen((o) => !o);
    window.addEventListener("keydown", onKey);
    window.addEventListener("terminal:toggle", onToggle);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("terminal:toggle", onToggle);
    };
  }, [open]);

  // on open: boot message (once), focus, lock scroll
  useEffect(() => {
    if (!open) return;
    if (lines.length === 0) {
      print("vkm shell v1.0 — Vamsi Maram's portfolio.", "out");
      print("type 'help' to see what you can do.  ·  press ` or esc to exit.", "out");
    }
    const t = window.setTimeout(() => inputRef.current?.focus(), 40);
    stopLenis();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.clearTimeout(t);
      document.body.style.overflow = prev;
      startLenis();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  // autoscroll
  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight });
  }, [lines]);

  const onInputKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      run(input);
      setInput("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHistIdx((i) => {
        const ni = Math.min(history.length - 1, i + 1);
        if (history[ni] !== undefined) setInput(history[ni]);
        return ni;
      });
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setHistIdx((i) => {
        const ni = Math.max(-1, i - 1);
        setInput(ni === -1 ? "" : history[ni] ?? "");
        return ni;
      });
    } else if (e.key === "Tab") {
      e.preventDefault();
      const partial = input.trim().toLowerCase();
      if (partial) {
        const match = names.filter((n) => n.startsWith(partial));
        if (match.length === 1) setInput(match[0] + " ");
        else if (match.length > 1) print(`${PROMPT} ${input}\n${match.join("   ")}`, "in");
      }
    } else if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      setLines([]);
    }
  };

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[1150] flex items-center justify-center px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={() => setOpen(false)}
        >
          <div className="absolute inset-0" style={{ background: "rgba(4,4,6,0.7)", backdropFilter: "blur(6px)" }} />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Terminal"
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.28, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex w-full max-w-2xl flex-col overflow-hidden rounded-xl"
            style={{
              height: "min(66vh, 560px)",
              background: "#0a0a0c",
              border: "1px solid var(--border-hi)",
              boxShadow: "var(--shadow-float)",
              fontFamily: "var(--font-jetbrains-mono), ui-monospace, monospace",
            }}
          >
            {/* title bar */}
            <div className="flex items-center gap-2 border-b px-4 py-2.5" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
              <span className="h-3 w-3 rounded-full" style={{ background: "#e0564a" }} />
              <span className="h-3 w-3 rounded-full" style={{ background: "#e0a84a" }} />
              <span className="h-3 w-3 rounded-full" style={{ background: "#5c9a7c" }} />
              <span className="ml-2 text-[12px]" style={{ color: "var(--text-faint)" }}>
                guest@vkm — portfolio shell
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="ml-auto text-[12px]"
                style={{ color: "var(--text-faint)" }}
                aria-label="Close terminal"
              >
                esc
              </button>
            </div>

            {/* body */}
            <div ref={bodyRef} className="flex-1 overflow-y-auto px-4 py-3 text-[13px] leading-relaxed">
              {lines.map((l) => (
                <div
                  key={l.id}
                  className="whitespace-pre-wrap break-words"
                  style={{ color: l.kind === "in" ? "var(--text)" : "var(--text-dim)", marginBottom: 2 }}
                >
                  {l.kind === "in" ? (
                    <span>
                      <span style={{ color: "var(--copper)" }}>{PROMPT}</span>
                      {l.text.slice(PROMPT.length)}
                    </span>
                  ) : (
                    l.text
                  )}
                </div>
              ))}

              {/* live input line */}
              <div className="flex items-center">
                <span style={{ color: "var(--copper)" }}>{PROMPT}</span>
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={onInputKey}
                  spellCheck={false}
                  autoComplete="off"
                  autoCapitalize="off"
                  className="ml-2 flex-1 border-0 bg-transparent text-[13px] focus:outline-none"
                  style={{ color: "var(--text)", fontFamily: "inherit", caretColor: "var(--copper)" }}
                  aria-label="Terminal input"
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

/* ---------------- commands ---------------- */

function buildCommands(clear: () => void, close: () => void): Record<string, (args: string[]) => string> {
  const storyList = stories.map((s) => `  ${s.id.padEnd(20)} ${s.title}`).join("\n");
  const validStory = (id: string) => stories.some((s) => s.id === id);

  return {
    help: () =>
      [
        "available commands",
        "",
        "  about          who I am, in one line",
        "  experience     roles at PwC · IBM · Infosys",
        "  projects       list case studies (alias: ls)",
        "  skills         the stack I reach for",
        "  lab            interactive demos in the Lab",
        "  open <id>      open a case study  (e.g. open payment)",
        "  goto <section> jump to a section  (" + SECTIONS.join(", ") + ")",
        "  contact        how to reach me",
        "  social         linkedin · leetcode",
        "  resume         résumé availability",
        "  clear          clear the screen (ctrl+l)",
        "  exit           close the terminal",
      ].join("\n"),

    about: () =>
      [
        `${siteConfig.name} — ${recruiter.role}`,
        "",
        recruiter.summary,
      ].join("\n"),
    whoami: () => `${siteConfig.name} · ${recruiter.role} · ${recruiter.years} yrs`,

    experience: () =>
      seasons
        .map((s) => `  ${s.period.padEnd(22)} ${s.company} — ${s.role}\n      ${s.logline}`)
        .join("\n\n"),
    work: () =>
      seasons.map((s) => `  ${s.period.padEnd(22)} ${s.company} — ${s.role}`).join("\n"),

    projects: () => `case studies (use 'open <id>'):\n\n${storyList}`,
    ls: () => `case studies (use 'open <id>'):\n\n${storyList}`,

    skills: () =>
      skillGroups.map((g) => `  ${g.group}\n      ${g.items.join(", ")}`).join("\n\n"),

    lab: () => {
      close();
      scrollToSection("lab");
      return `the Lab has ${labItems.filter((l) => l.kind === "demo").length} runnable demos. taking you there…`;
    },

    open: (args) => {
      const id = (args[0] || "").toLowerCase();
      if (!id) return "usage: open <id>. try 'projects' to list them.";
      if (!validStory(id)) return `no case study '${id}'. run 'projects' to see valid ids.`;
      const title = stories.find((s) => s.id === id)?.title;
      close();
      openStory(id);
      return `opening "${title}"…`;
    },

    goto: (args) => {
      const sec = (args[0] || "").toLowerCase();
      if (!SECTIONS.includes(sec)) return `unknown section '${sec}'. options: ${SECTIONS.join(", ")}`;
      close();
      scrollToSection(sec);
      return `→ ${sec}`;
    },

    contact: () =>
      [
        `email    ${siteConfig.email}`,
        `phone    ${siteConfig.phone}`,
        `web      ${siteConfig.portfolio}`,
      ].join("\n"),

    social: () => {
      const s = siteConfig.socials as { linkedin?: string; leetcode?: string; github?: string };
      const out: string[] = [];
      if (s.linkedin) out.push(`linkedin   ${s.linkedin}`);
      if (s.leetcode) out.push(`leetcode   ${s.leetcode}`);
      if (s.github) out.push(`github     ${s.github}`);
      return out.length ? out.join("\n") : "no public profiles linked yet.";
    },
    links: () => {
      const s = siteConfig.socials as { linkedin?: string; leetcode?: string };
      return [s.linkedin && `linkedin   ${s.linkedin}`, s.leetcode && `leetcode   ${s.leetcode}`]
        .filter(Boolean)
        .join("\n");
    },

    resume: () =>
      siteConfig.resumeUrl
        ? `résumé: ${siteConfig.resumeUrl}`
        : `résumé available on request — email ${siteConfig.email}.`,

    clear: () => {
      clear();
      return "";
    },
    exit: () => {
      close();
      return "";
    },
    quit: () => {
      close();
      return "";
    },

    echo: (args) => args.join(" "),
    date: () => new Date().toString(),

    // easter eggs
    sudo: () => "nice try. you don't have root here 😏",
    ls_la: () => "you found the flag: reliability > everything.",
    matrix: () => "there is no spoon. (but there is a Lab — try 'lab')",
    coffee: () => "☕  brewing… systems run on it.",
  };
}
