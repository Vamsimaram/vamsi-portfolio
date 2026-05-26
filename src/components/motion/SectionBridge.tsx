"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface SectionBridgeProps {
  text: string;
  subtext?: string;
}

export function SectionBridge({ text, subtext }: SectionBridgeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    const textEl = textRef.current;
    if (!el || !textEl) return;

    gsap.fromTo(
      textEl,
      { clipPath: "inset(0 100% 0 0)" },
      {
        clipPath: "inset(0 0% 0 0)",
        duration: 1.4,
        ease: "power4.inOut",
        scrollTrigger: {
          trigger: el,
          start: "top 80%",
          end: "top 30%",
          scrub: 1,
        },
      }
    );
  }, []);

  return (
    <div
      ref={ref}
      className="relative py-20 md:py-28 overflow-hidden bg-white"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(168,168,168,0.02)_0%,transparent_70%)]" />
      <div className="px-6 md:px-16 lg:px-24 max-w-[1400px] mx-auto">
        <p
          ref={textRef}
          className="font-display text-[clamp(1.25rem,3vw,2rem)] tracking-[-0.01em] text-titanium/50"
          style={{ clipPath: "inset(0 100% 0 0)" }}
        >
          {text}
        </p>
        {subtext && (
          <p className="mt-4 text-xs tracking-[0.2em] uppercase text-titanium/15">
            {subtext}
          </p>
        )}
      </div>
    </div>
  );
}
