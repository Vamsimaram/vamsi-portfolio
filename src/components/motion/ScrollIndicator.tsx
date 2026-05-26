"use client";

import { motion } from "framer-motion";

export function ScrollIndicator() {
  return (
    <motion.div
      className="absolute bottom-10 left-8 md:left-16 flex flex-col items-start gap-3"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 2.5, duration: 1 }}
    >
      <span className="text-[10px] tracking-[0.3em] uppercase text-muted/60">
        Scroll
      </span>
      <div className="relative h-12 w-px bg-titanium/10 overflow-hidden">
        <motion.div
          className="absolute top-0 left-0 w-full h-1/2 bg-titanium/40"
          animate={{ y: ["0%", "200%"] }}
          transition={{
            duration: 1.8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>
    </motion.div>
  );
}
