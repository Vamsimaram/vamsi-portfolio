"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface LineRevealProps {
  lines: string[];
  className?: string;
  lineClassName?: string;
}

export function LineReveal({ lines, className, lineClassName }: LineRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const lineEls = el.querySelectorAll(".reveal-line-inner");

    gsap.fromTo(
      lineEls,
      { y: "100%", opacity: 0 },
      {
        y: "0%",
        opacity: 1,
        duration: 1.1,
        stagger: 0.15,
        ease: "power4.out",
        scrollTrigger: {
          trigger: el,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      }
    );
  }, [lines]);

  return (
    <div ref={ref} className={className}>
      {lines.map((line, i) => (
        <div key={i} className="overflow-hidden">
          <p className={cn("reveal-line-inner", lineClassName)}>{line}</p>
        </div>
      ))}
    </div>
  );
}
