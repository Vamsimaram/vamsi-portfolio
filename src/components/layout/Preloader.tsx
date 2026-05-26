"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Preloader() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          return 100;
        }
        return p + Math.random() * 18 + 4;
      });
    }, 120);

    const timeout = setTimeout(() => {
      setVisible(false);
      document.body.style.overflow = "";
    }, 2200);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-white"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.p
            className="text-[10px] tracking-[0.5em] uppercase text-titanium/40 mb-12"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Initializing
          </motion.p>

          <motion.div
            className="relative w-48 h-px bg-titanium/10 overflow-hidden"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.4 }}
          >
            <motion.div
              className="absolute inset-y-0 left-0 bg-titanium/60"
              style={{ width: `${Math.min(progress, 100)}%` }}
            />
          </motion.div>

          <motion.p
            className="mt-6 font-display text-4xl tracking-[-0.03em] text-text-primary/80"
            initial={{ opacity: 0 }}
            animate={{ opacity: progress > 60 ? 1 : 0 }}
            transition={{ duration: 0.5 }}
          >
            VM
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
