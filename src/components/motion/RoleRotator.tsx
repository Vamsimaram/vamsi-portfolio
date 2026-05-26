"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { heroRoles } from "@/data/content";

const HOLD_MS = 3200;
const INITIAL_DELAY_MS = 2200;

export function RoleRotator() {
  const [index, setIndex] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const startTimer = setTimeout(() => setStarted(true), INITIAL_DELAY_MS);
    return () => clearTimeout(startTimer);
  }, []);

  useEffect(() => {
    if (!started) return;

    const interval = setInterval(() => {
      setIndex((i) => (i + 1) % heroRoles.length);
    }, HOLD_MS);

    return () => clearInterval(interval);
  }, [started]);

  return (
    <div className="relative overflow-hidden">
      <div className="relative h-[2.5rem] md:h-[3rem] lg:h-[3.25rem]">
        <AnimatePresence mode="wait">
          <motion.div
            key={heroRoles[index]}
            initial={{ y: "110%", opacity: 0, filter: "blur(6px)" }}
            animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
            exit={{ y: "-110%", opacity: 0, filter: "blur(6px)" }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 flex items-center"
          >
            <p className="font-display text-2xl md:text-3xl lg:text-4xl tracking-[-0.02em] text-text-primary whitespace-nowrap">
              {heroRoles[index]}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-4 flex items-center gap-2">
        {heroRoles.map((role, i) => (
          <motion.span
            key={role}
            className="h-[2px] rounded-full bg-text-primary/20"
            animate={{
              width: i === index ? 28 : 10,
              backgroundColor:
                i === index ? "rgba(17,17,16,0.85)" : "rgba(17,17,16,0.15)",
            }}
            transition={{ duration: 0.4 }}
          />
        ))}
      </div>
    </div>
  );
}
