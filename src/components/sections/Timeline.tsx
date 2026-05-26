"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { experiences } from "@/data/content";
import { useMediaQuery } from "@/hooks/useMediaQuery";

gsap.registerPlugin(ScrollTrigger);

function TimelineNode({
  exp,
  index,
}: {
  exp: (typeof experiences)[number];
  index: number;
}) {
  return (
    <div className="timeline-node relative flex-shrink-0 w-[92vw] md:w-[65vw] lg:w-[50vw] px-4 md:px-6">
      <div className="glass-card relative p-8 md:p-12 min-h-[480px] flex flex-col justify-center">
        <div className="absolute inset-0 overflow-hidden pointer-events-none select-none rounded-sm">
          {exp.ambient.map((word, i) => (
            <span
              key={word}
              className="absolute font-display text-[clamp(3.5rem,10vw,6rem)] tracking-tight text-text-primary/[0.035] leading-none"
              style={{
                top: `${8 + i * 26}%`,
                right: `${2 + i * 10}%`,
              }}
            >
              {word}
            </span>
          ))}
        </div>

        <div className="relative z-10">
          <div className="flex items-start justify-between gap-6 mb-8">
            <p className="text-[10px] tracking-[0.35em] uppercase text-text-secondary">
              {exp.period}
            </p>
            <span className="font-display text-5xl md:text-6xl text-text-primary/[0.08] leading-none">
              0{index + 1}
            </span>
          </div>

          <h3 className="font-display text-4xl md:text-5xl lg:text-[3.5rem] tracking-[-0.03em] text-text-primary mb-2 leading-[0.95]">
            {exp.company}
          </h3>
          <p className="text-sm text-text-secondary mb-10">{exp.role}</p>

          <p className="font-display text-2xl md:text-3xl lg:text-[2rem] tracking-[-0.02em] text-text-primary leading-[1.15] max-w-xl mb-8">
            {exp.hook}
          </p>

          <p className="text-base md:text-[17px] text-text-primary/75 leading-[1.85] max-w-xl mb-10">
            {exp.narrative}
          </p>

          <div className="flex flex-wrap gap-2">
            {exp.domains.map((domain) => (
              <span
                key={domain}
                className="glass-chip text-[10px] tracking-[0.12em] uppercase px-3 py-2 text-text-primary"
              >
                {domain}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function Timeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const isMobile = useMediaQuery("(max-width: 768px)");

  useEffect(() => {
    if (isMobile) return;

    const container = containerRef.current;
    const track = trackRef.current;
    if (!container || !track) return;

    const scrollWidth = track.scrollWidth - container.offsetWidth;

    const tween = gsap.to(track, {
      x: -scrollWidth,
      ease: "none",
      scrollTrigger: {
        trigger: container,
        start: "top top",
        end: () => `+=${scrollWidth * 1.2}`,
        pin: true,
        scrub: 1,
        invalidateOnRefresh: true,
      },
    });

    return () => {
      tween.kill();
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === container) st.kill();
      });
    };
  }, [isMobile]);

  return (
    <section id="timeline" className="relative bg-bg-secondary">
      <div className="px-6 md:px-16 lg:px-24 pt-28 md:pt-40 pb-16 md:pr-32">
        <p className="text-[10px] tracking-[0.4em] uppercase text-text-secondary mb-4">
          Work
        </p>
        <h2 className="font-display text-[clamp(2.5rem,6vw,5rem)] tracking-[-0.03em] text-text-primary max-w-4xl leading-[1.02]">
          Three years across enterprise, product, and production systems
        </h2>
        <p className="mt-6 text-base md:text-lg text-text-secondary max-w-2xl leading-relaxed">
          Blue Horse Digital pulled me full stack with AI powered product features.
          Hexaware hardened me on APIs and LLM integration under real load. IBM
          taught me event driven backend at scale. Most recent first. Scroll through
          each chapter.
        </p>
      </div>

      <div className="relative mx-6 md:mx-16 lg:mx-24 h-px bg-border mb-14 md:mr-32" />

      {isMobile ? (
        <div className="px-6 pb-28 space-y-10">
          {experiences.map((exp, i) => (
            <TimelineNode key={exp.id} exp={exp} index={i} />
          ))}
        </div>
      ) : (
        <div ref={containerRef} className="relative h-[130vh] overflow-hidden bg-bg-secondary">
          <div
            ref={trackRef}
            className="absolute top-0 left-0 flex items-center h-full gap-8 md:gap-12 pl-6 md:pl-16 lg:pl-24 pr-32"
          >
            {experiences.map((exp, i) => (
              <TimelineNode key={exp.id} exp={exp} index={i} />
            ))}
            <div className="flex-shrink-0 w-[8vw]" />
          </div>
        </div>
      )}
    </section>
  );
}
