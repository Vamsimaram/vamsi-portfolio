"use client";

import { motion } from "framer-motion";
import { heroWords } from "@/data/content";

const positions = [
  { x: "8%", y: "18%", z: 60, delay: 0 },
  { x: "72%", y: "12%", z: 40, delay: 0.3 },
  { x: "85%", y: "45%", z: 80, delay: 0.6 },
  { x: "15%", y: "65%", z: 50, delay: 0.9 },
  { x: "55%", y: "72%", z: 70, delay: 1.2 },
  { x: "35%", y: "28%", z: 30, delay: 1.5 },
  { x: "90%", y: "78%", z: 55, delay: 1.8 },
  { x: "5%", y: "42%", z: 45, delay: 2.1 },
];

export function FloatingWords() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {heroWords.map((word, i) => {
        const pos = positions[i % positions.length];
        return (
          <motion.span
            key={word}
            className="absolute text-[10px] md:text-xs tracking-[0.15em] uppercase text-titanium/35 font-mono whitespace-nowrap"
            style={{
              left: pos.x,
              top: pos.y,
              transform: `translateZ(${pos.z}px)`,
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{
              opacity: [0.15, 0.35, 0.15],
              y: [0, -8, 0],
            }}
            transition={{
              opacity: { duration: 4 + i * 0.5, repeat: Infinity, ease: "easeInOut" },
              y: { duration: 5 + i * 0.3, repeat: Infinity, ease: "easeInOut", delay: pos.delay },
            }}
          >
            {word}
          </motion.span>
        );
      })}
    </div>
  );
}
