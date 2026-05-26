"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { education } from "@/data/content";

gsap.registerPlugin(ScrollTrigger);

export function Education() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const items = sectionRef.current?.querySelectorAll(".edu-item");
    if (!items) return;

    gsap.fromTo(
      items,
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.25,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          toggleActions: "play none none none",
        },
      }
    );
  }, []);

  return (
    <section
      id="education"
      ref={sectionRef}
      className="relative py-24 md:py-36 bg-bg-secondary"
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-border" />

      <div className="px-6 md:px-16 lg:px-24 max-w-[1400px] mx-auto">
        <p className="text-[10px] tracking-[0.4em] uppercase text-text-secondary mb-4">
          Education
        </p>
        <h2 className="font-display text-[clamp(2rem,4vw,3rem)] tracking-[-0.02em] text-text-primary mb-16 md:mb-20">
          Where I learned to build
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
          {education.map((item) => (
            <div
              key={item.id}
              className="edu-item opacity-0 glass-card p-8 md:p-10"
            >
              <p className="text-[10px] tracking-[0.3em] uppercase text-text-secondary mb-4">
                {item.period}
              </p>
              <h3 className="font-display text-xl md:text-2xl tracking-[-0.02em] text-text-primary mb-2 leading-snug">
                {item.institution}
              </h3>
              <p className="text-sm text-text-primary font-medium mb-5">
                {item.degree}
              </p>
              <p className="text-sm text-text-secondary leading-relaxed">
                {item.story}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
