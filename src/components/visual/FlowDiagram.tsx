"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

interface FlowDiagramProps {
  layers: readonly string[];
  flow: readonly string[];
  scale: string;
  index: number;
}

export function FlowDiagram({ layers, flow, scale, index }: FlowDiagramProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });

  return (
    <div ref={ref} className="relative w-full max-w-lg mx-auto">
      <div className="mb-8 flex items-end justify-between">
        <p className="text-[10px] tracking-[0.3em] uppercase text-text-secondary">
          Architecture
        </p>
        <div className="text-right">
          <p className="text-[10px] tracking-[0.3em] uppercase text-text-secondary">
            Capacity
          </p>
          <p className="font-display text-2xl text-text-primary tracking-tight">
            {scale}
          </p>
        </div>
      </div>

      <div className="space-y-2">
        {layers.map((layer, i) => (
          <motion.div
            key={layer}
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className="flex items-center justify-between px-5 py-4 border border-border bg-white"
          >
            <div className="flex items-center gap-3">
              <span className="text-[10px] font-mono text-text-secondary">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-sm font-medium text-text-primary tracking-wide uppercase">
                {layer}
              </span>
            </div>
            <div className="flex gap-1">
              {[0, 1, 2].map((d) => (
                <motion.div
                  key={d}
                  className="w-1 h-3 bg-text-primary/20 rounded-full"
                  animate={{ scaleY: [0.4, 1, 0.4] }}
                  transition={{
                    duration: 1.2,
                    repeat: Infinity,
                    delay: d * 0.15 + i * 0.1,
                  }}
                />
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-10">
        <p className="text-[10px] tracking-[0.3em] uppercase text-text-secondary mb-4">
          Request flow
        </p>
        <div className="flex flex-wrap gap-2">
          {flow.map((step, i) => (
            <motion.span
              key={step}
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.4 + i * 0.08 }}
              className="text-[10px] tracking-[0.12em] uppercase px-3 py-2 border border-border bg-bg-secondary text-text-primary font-medium"
            >
              {step}
            </motion.span>
          ))}
        </div>
      </div>
    </div>
  );
}
