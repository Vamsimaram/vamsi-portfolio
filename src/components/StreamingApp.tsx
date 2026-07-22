"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AmbientBackground } from "@/components/layout/AmbientBackground";
import { Cursor } from "@/components/layout/Cursor";
import { TopNav } from "@/components/layout/TopNav";
import { NavScrim } from "@/components/layout/NavScrim";
import { CommandPalette } from "@/components/layout/CommandPalette";
import { Terminal } from "@/components/system/Terminal";
import { Landing } from "@/components/landing/Landing";
import { Browse } from "@/components/browse/Browse";
import { Experience } from "@/components/sections/Experience";
import { Education } from "@/components/sections/Education";
import { Lab } from "@/components/sections/Lab";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { ProjectCaseStudy } from "@/components/story/ProjectCaseStudy";
import { RecruiterView } from "@/components/recruiter/RecruiterView";
import { RecruiterProgress } from "@/components/recruiter/RecruiterProgress";
import { stories } from "@/data/content";
import { scrollToTop } from "@/lib/lenis";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * StreamingApp — the whole experience. Gates on the cinematic Landing, then
 * reveals the browse. A Recruiter Mode toggle cross-morphs the entire view
 * into a concise 2-minute brief. Opening a story mounts the case-study overlay.
 */
export function StreamingApp() {
  const [entered, setEntered] = useState(false);
  const [recruiter, setRecruiter] = useState(false);
  const [open, setOpen] = useState<{ id: string; section?: string } | null>(null);

  const enter = useCallback(() => setEntered(true), []);

  const toggleRecruiter = useCallback((next?: boolean) => {
    setRecruiter((r) => {
      const v = typeof next === "boolean" ? next : !r;
      if (v) {
        setEntered(true);
        setOpen(null);
        scrollToTop(true);
      }
      return v;
    });
  }, []);

  // Landing keyboard shortcut (Enter) + lock scroll until entered
  useEffect(() => {
    if (entered) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Enter") enter();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [entered, enter]);

  // Open a story from anywhere (command palette, recruiter cards, etc.)
  useEffect(() => {
    const onOpen = (e: Event) => {
      const id = (e as CustomEvent<{ id: string }>).detail?.id;
      if (id && stories.some((s) => s.id === id)) {
        setEntered(true);
        setOpen({ id });
      }
    };
    window.addEventListener("story:open", onOpen);
    return () => window.removeEventListener("story:open", onOpen);
  }, []);

  const openStory = useCallback((id: string, opts?: { section?: string }) => {
    setOpen({ id, section: opts?.section });
  }, []);

  const activeStory = open ? stories.find((s) => s.id === open.id) ?? null : null;

  return (
    <>
      <AmbientBackground />
      <Cursor />
      <CommandPalette />
      <Terminal />

      <AnimatePresence>
        {!entered && <Landing key="landing" onEnter={enter} />}
      </AnimatePresence>

      <div style={{ opacity: entered ? 1 : 0, transition: "opacity 0.6s var(--ease)" }}>
        {entered && <NavScrim />}
        <TopNav recruiter={recruiter} onToggleRecruiter={() => toggleRecruiter()} />

        {/* The whole view cross-morphs between browse and recruiter brief */}
        <AnimatePresence mode="wait" initial={false}>
          {recruiter ? (
            <motion.div
              key="recruiter"
              initial={{ opacity: 0, scale: 0.985, filter: "blur(4px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 0.985, filter: "blur(4px)" }}
              transition={{ duration: 0.55, ease: EASE }}
            >
              <RecruiterView onExit={() => toggleRecruiter(false)} onOpenStory={(id) => openStory(id)} />
            </motion.div>
          ) : (
            <motion.main
              key="browse"
              initial={{ opacity: 0, scale: 0.99 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.99 }}
              transition={{ duration: 0.55, ease: EASE }}
              className="relative"
            >
              <Browse onOpenStory={openStory} />
              <Experience />
              <Education />
              <Lab />
              <About />
              <Contact />
            </motion.main>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {recruiter && entered && <RecruiterProgress key="rec-progress" onExit={() => toggleRecruiter(false)} />}
      </AnimatePresence>

      <AnimatePresence>
        {activeStory && (
          <ProjectCaseStudy
            key={activeStory.id}
            story={activeStory}
            initialSection={open?.section}
            onClose={() => setOpen(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
