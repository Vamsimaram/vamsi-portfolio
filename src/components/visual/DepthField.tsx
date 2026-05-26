"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

export function DepthField() {
  const layer1 = useRef<HTMLDivElement>(null);
  const layer2 = useRef<HTMLDivElement>(null);
  const layer3 = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;

      if (layer1.current) {
        layer1.current.style.transform = `translate(${x * 15}px, ${y * 10}px)`;
      }
      if (layer2.current) {
        layer2.current.style.transform = `translate(${x * -25}px, ${y * -15}px)`;
      }
      if (layer3.current) {
        layer3.current.style.transform = `translate(${x * 40}px, ${y * 25}px)`;
      }
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div
        ref={layer1}
        className="absolute -inset-[20%] transition-transform duration-[2000ms] ease-out"
        style={{
          background:
            "radial-gradient(circle at 25% 40%, rgba(17,17,16,0.04) 0%, transparent 45%)",
        }}
      />
      <div
        ref={layer2}
        className="absolute -inset-[30%] transition-transform duration-[2000ms] ease-out"
        style={{
          background:
            "radial-gradient(circle at 75% 25%, rgba(17,17,16,0.03) 0%, transparent 40%)",
        }}
      />
      <div
        ref={layer3}
        className="absolute -inset-[40%] transition-transform duration-[2000ms] ease-out"
      >
        {Array.from({ length: 6 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute border border-titanium/[0.08] rounded-full"
            style={{
              width: 120 + i * 80,
              height: 120 + i * 80,
              left: `${15 + i * 10}%`,
              top: `${20 + (i % 3) * 25}%`,
            }}
            animate={{
              opacity: [0.04, 0.1, 0.04],
              scale: [1, 1.02, 1],
            }}
            transition={{
              duration: 5 + i,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>
    </div>
  );
}
