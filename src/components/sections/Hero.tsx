"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { useMouseParallax } from "@/hooks/useMouseParallax";
import { FloatingWords } from "@/components/visual/FloatingWords";
import { SystemPulse } from "@/components/visual/SystemPulse";
import { DepthField } from "@/components/visual/DepthField";
import { ScrollIndicator } from "@/components/motion/ScrollIndicator";
import { RoleRotator } from "@/components/motion/RoleRotator";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const parallaxRef = useMouseParallax(30);
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;

    if (section && content) {
      gsap.to(content, {
        y: 120,
        opacity: 0.3,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });
    }

    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

    if (titleRef.current) {
      const chars = titleRef.current.querySelectorAll(".hero-char");
      tl.fromTo(
        chars,
        { y: "120%", opacity: 0 },
        { y: "0%", opacity: 1, duration: 1.2, stagger: 0.04 },
        0.3
      );
    }

    if (subtitleRef.current) {
      tl.fromTo(
        subtitleRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1 },
        1.2
      );
    }
  }, []);

  const name = "VAMSI MARAM";

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      <div
        ref={parallaxRef}
        className="absolute inset-0"
        style={{
          transform: "translate(var(--parallax-x, 0px), var(--parallax-y, 0px))",
        }}
      >
      <div className="absolute inset-0 bg-white" />
      <DepthField />

      {/* Subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(17,17,16,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(17,17,16,0.15) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      {/* Radial depth */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_50%,rgba(17,17,16,0.04)_0%,transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(17,17,16,0.03)_0%,transparent_50%)]" />

      <SystemPulse />
      <FloatingWords />

      {/* Particles */}
      <div className="absolute inset-0">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-px h-px bg-titanium/50 rounded-full"
            style={{
              left: `${10 + (i * 4.5) % 80}%`,
              top: `${15 + (i * 7.3) % 70}%`,
            }}
            animate={{
              opacity: [0.1, 0.5, 0.1],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 3 + (i % 5),
              repeat: Infinity,
              delay: i * 0.2,
            }}
          />
        ))}
      </div>

      </div>

      <div
        ref={contentRef}
        className="relative z-10 w-full px-6 md:px-16 lg:px-24 -translate-y-[4vh] md:-translate-y-[6vh]"
      >
        <div className="max-w-[1400px]">
          <h1
            ref={titleRef}
            className="font-display text-[clamp(3rem,11vw,9rem)] leading-[0.88] tracking-[-0.03em] text-text-primary font-medium"
          >
            {name.split("").map((char, i) => (
              <span key={i} className="inline-block overflow-hidden">
                <span className="hero-char inline-block">
                  {char === " " ? "\u00A0" : char}
                </span>
              </span>
            ))}
          </h1>

          <div className="mt-6 md:mt-10 ml-0 md:ml-[12%] lg:ml-[18%] max-w-xl">
            <div ref={subtitleRef} className="opacity-0">
              <RoleRotator />
            </div>
          </div>
        </div>
      </div>

      <ScrollIndicator />
    </section>
  );
}
