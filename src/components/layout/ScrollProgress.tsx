"use client";

import { useEffect, useState } from "react";

const sections = [
  { id: "hero", label: "Intro" },
  { id: "timeline", label: "Work" },
  { id: "projects", label: "Projects" },
  { id: "system-map", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export function ScrollProgress() {
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? scrollTop / docHeight : 0);

      const sectionEls = sections
        .map((s) => document.getElementById(s.id))
        .filter(Boolean) as HTMLElement[];

      let current = 0;
      sectionEls.forEach((el, i) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.5) current = i;
      });
      setActive(current);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed right-6 md:right-10 top-1/2 -translate-y-1/2 z-50 hidden md:flex flex-col items-end gap-6 pointer-events-none">
      <div className="relative h-32 w-px bg-text-primary/10 pointer-events-none">
        <div
          className="absolute top-0 left-0 w-full bg-titanium/60 transition-all duration-150"
          style={{ height: `${progress * 100}%` }}
        />
      </div>

      <div className="glass-nav flex flex-col gap-2 items-end pointer-events-auto p-2">
        {sections.map((s, i) => (
          <button
            key={s.id}
            type="button"
            onClick={() => {
              document.getElementById(s.id)?.scrollIntoView({ behavior: "smooth" });
            }}
            className={`text-[9px] tracking-[0.2em] uppercase transition-all duration-500 px-2 py-1 rounded-sm ${
              active === i
                ? "text-text-primary glass-nav-active"
                : "text-text-secondary/50 translate-x-1 hover:text-text-primary/70"
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>
    </div>
  );
}
